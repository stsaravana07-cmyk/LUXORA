import {
  storefrontRequest,
  normalizeShopifyProduct,
  ShopifyNotConfiguredError,
} from '../lib/shopify/client';
import {
  GET_PRODUCTS_QUERY,
  GET_COLLECTION_BY_HANDLE_QUERY,
  GET_PRODUCT_BY_HANDLE_QUERY,
} from '../lib/shopify/queries';
import { PREVIEW_CATALOG } from '../data/previewCatalog';

/**
 * Fetches all products from Shopify Storefront API.
 * Falls back to PREVIEW_CATALOG only when Shopify credentials are not configured.
 */
export async function fetchProducts({ sort = 'featured', query = '' } = {}) {
  const sortMapping = {
    featured: { sortKey: 'BEST_SELLING', reverse: false },
    'price-asc': { sortKey: 'PRICE', reverse: false },
    'price-desc': { sortKey: 'PRICE', reverse: true },
    popular: { sortKey: 'BEST_SELLING', reverse: false },
  };
  const { sortKey, reverse } = sortMapping[sort] || sortMapping.featured;

  try {
    const data = await storefrontRequest(GET_PRODUCTS_QUERY, {
      first: 40,
      sortKey,
      reverse,
      query: query ? query : null,
    });
    const products = (data?.products?.edges || []).map((e) =>
      normalizeShopifyProduct(e.node)
    );
    return { products, mode: 'shopify' };
  } catch (err) {
    if (err instanceof ShopifyNotConfiguredError) {
      return { products: PREVIEW_CATALOG, mode: 'preview' };
    }
    throw err;
  }
}

/**
 * Fetches a collection by handle ('men', 'women', etc.) from Shopify Storefront API.
 */
export async function fetchCollectionByHandle(handle) {
  try {
    const data = await storefrontRequest(GET_COLLECTION_BY_HANDLE_QUERY, {
      handle,
      first: 40,
    });

    if (data?.collection) {
      const products = (data.collection.products?.edges || []).map((e) =>
        normalizeShopifyProduct(e.node)
      );
      return {
        collection: {
          title: data.collection.title,
          description: data.collection.description,
        },
        products,
        mode: 'shopify',
      };
    }

    // Fallback if collection handle isn't created yet in Shopify
    return { collection: null, products: [], mode: 'shopify' };
  } catch (err) {
    if (err instanceof ShopifyNotConfiguredError) {
      const filtered =
        handle === 'accessories'
          ? PREVIEW_CATALOG.filter((p) =>
              ['Accessories', 'Watches'].includes(p.category)
            )
          : PREVIEW_CATALOG.filter(
              (p) => p.gender === handle || p.gender === 'unisex'
            );
      return {
        collection: null,
        products: filtered,
        mode: 'preview',
      };
    }
    throw err;
  }
}

/**
 * Fetches a single product by handle from Shopify Storefront API.
 */
export async function fetchProductByHandle(handle) {
  try {
    const data = await storefrontRequest(GET_PRODUCT_BY_HANDLE_QUERY, { handle });
    return {
      product: normalizeShopifyProduct(data?.product),
      mode: 'shopify',
    };
  } catch (err) {
    if (err instanceof ShopifyNotConfiguredError) {
      const product = PREVIEW_CATALOG.find((p) => p.handle === handle) || null;
      return { product, mode: 'preview' };
    }
    throw err;
  }
}
