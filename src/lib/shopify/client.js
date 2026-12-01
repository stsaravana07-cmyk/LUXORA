/**
 * Shopify Storefront API Client
 *
 * Uses the `/api/shopify` serverless proxy by default so Storefront API tokens
 * remain server-side on Vercel. Supports optional direct browser mode only when
 * VITE_SHOPIFY_STORE_DOMAIN and VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN are
 * explicitly provided for local Vite-only development.
 */

export class ShopifyNotConfiguredError extends Error {
  constructor(message = 'Shopify Storefront API is not configured') {
    super(message);
    this.name = 'ShopifyNotConfiguredError';
  }
}

const DIRECT_DOMAIN = import.meta.env.VITE_SHOPIFY_STORE_DOMAIN;
const DIRECT_TOKEN = import.meta.env.VITE_SHOPIFY_STOREFRONT_ACCESS_TOKEN;
const API_VERSION = import.meta.env.VITE_SHOPIFY_API_VERSION || '2025-01';

export function hasDirectShopifyEnv() {
  return Boolean(DIRECT_DOMAIN && DIRECT_TOKEN);
}

/**
 * Executes a GraphQL operation against the Shopify Storefront API.
 */
export async function storefrontRequest(query, variables = {}) {
  // 1. Optional local direct mode (only if VITE_ env vars are explicitly set)
  if (hasDirectShopifyEnv()) {
    const cleanDomain = DIRECT_DOMAIN.replace(/^https?:\/\//, '').replace(/\/+$/, '');
    const endpoint = `https://${cleanDomain}/api/${API_VERSION}/graphql.json`;
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': DIRECT_TOKEN,
      },
      body: JSON.stringify({ query, variables }),
    });

    const json = await res.json();
    if (!res.ok || json.errors?.length) {
      const msg = json.errors?.[0]?.message || 'Shopify Storefront API error';
      throw new Error(msg);
    }
    return json.data;
  }

  // 2. Production / Vercel serverless proxy mode
  let res;
  try {
    res = await fetch('/api/shopify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables }),
    });
  } catch {
    throw new ShopifyNotConfiguredError('Unable to reach /api/shopify proxy');
  }

  // When running `vite` locally without Vercel Dev, /api/shopify returns 404
  if (res.status === 404 || res.status === 503) {
    throw new ShopifyNotConfiguredError(
      'Shopify Storefront API credentials are not configured.'
    );
  }

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new ShopifyNotConfiguredError('Shopify API proxy returned non-JSON response');
  }

  const json = await res.json();
  if (json.configured === false) {
    throw new ShopifyNotConfiguredError(json.error);
  }

  if (!res.ok || json.errors?.length) {
    const msg = json.errors?.[0]?.message || json.error || 'Shopify Storefront API error';
    throw new Error(msg);
  }

  return json.data;
}

/**
 * Normalizes a Shopify Product node into the unified LUXORA product model.
 */
export function normalizeShopifyProduct(node) {
  if (!node) return null;

  const images = (node.images?.edges || []).map((e) => ({
    id: e.node.id,
    url: e.node.url,
    alt: e.node.altText || node.title,
  }));

  const variants = (node.variants?.edges || []).map((e) => ({
    id: e.node.id,
    title: e.node.title,
    availableForSale: e.node.availableForSale,
    price: parseFloat(e.node.price?.amount || 0),
    currencyCode: e.node.price?.currencyCode || 'AED',
    compareAtPrice: e.node.compareAtPrice
      ? parseFloat(e.node.compareAtPrice.amount)
      : null,
    selectedOptions: e.node.selectedOptions || [],
    image: e.node.image?.url || images[0]?.url || '',
  }));

  const minPrice = parseFloat(node.priceRange?.minVariantPrice?.amount || 0);
  const currencyCode = node.priceRange?.minVariantPrice?.currencyCode || 'AED';

  // Infer collection from tags or productType
  const tagsLower = (node.tags || []).map((t) => t.toLowerCase());
  let gender = 'unisex';
  if (tagsLower.includes('women') || tagsLower.includes('womenswear')) {
    gender = 'women';
  } else if (tagsLower.includes('men') || tagsLower.includes('menswear')) {
    gender = 'men';
  }

  return {
    id: node.id,
    handle: node.handle,
    title: node.title,
    description: node.description,
    descriptionHtml: node.descriptionHtml,
    category: node.productType || 'Ready-to-Wear',
    gender,
    tags: node.tags || [],
    availableForSale: node.availableForSale,
    price: minPrice,
    currencyCode,
    images,
    options: node.options || [],
    variants,
    source: 'shopify',
  };
}

/**
 * Normalizes a Shopify Cart node into the unified LUXORA cart model.
 */
export function normalizeShopifyCart(cart) {
  if (!cart) return null;

  const lines = (cart.lines?.edges || []).map(({ node }) => {
    const merch = node.merchandise;
    return {
      id: node.id,
      variantId: merch.id,
      quantity: node.quantity,
      title: merch.product?.title || 'Product',
      handle: merch.product?.handle || '',
      variantTitle: merch.title,
      selectedOptions: merch.selectedOptions || [],
      price: parseFloat(merch.price?.amount || 0),
      lineTotal: parseFloat(node.cost?.totalAmount?.amount || 0),
      currencyCode: merch.price?.currencyCode || 'AED',
      image: merch.image?.url || '',
    };
  });

  return {
    id: cart.id,
    checkoutUrl: cart.checkoutUrl,
    totalQuantity: cart.totalQuantity || 0,
    subtotal: parseFloat(cart.cost?.subtotalAmount?.amount || 0),
    currencyCode: cart.cost?.subtotalAmount?.currencyCode || 'AED',
    lines,
    source: 'shopify',
  };
}
