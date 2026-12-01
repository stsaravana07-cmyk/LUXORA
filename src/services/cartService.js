import {
  storefrontRequest,
  normalizeShopifyCart,
  ShopifyNotConfiguredError,
} from '../lib/shopify/client';
import {
  GET_CART_QUERY,
  CREATE_CART_MUTATION,
  ADD_CART_LINES_MUTATION,
  UPDATE_CART_LINES_MUTATION,
  REMOVE_CART_LINES_MUTATION,
} from '../lib/shopify/queries';

const SHOPIFY_CART_ID_KEY = 'luxora_shopify_cart_id';
const PREVIEW_CART_KEY = 'luxora_preview_cart';

const EMPTY_CART = {
  id: null,
  checkoutUrl: null,
  totalQuantity: 0,
  subtotal: 0,
  currencyCode: 'AED',
  lines: [],
  source: 'preview',
};

function readPreviewCart() {
  try {
    const raw = localStorage.getItem(PREVIEW_CART_KEY);
    if (!raw) return { ...EMPTY_CART };
    const parsed = JSON.parse(raw);
    return recalculatePreviewCart(parsed.lines || []);
  } catch {
    return { ...EMPTY_CART };
  }
}

function writePreviewCart(lines) {
  const cart = recalculatePreviewCart(lines);
  localStorage.setItem(PREVIEW_CART_KEY, JSON.stringify(cart));
  return cart;
}

function recalculatePreviewCart(lines) {
  const totalQuantity = lines.reduce((sum, l) => sum + l.quantity, 0);
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.quantity, 0);
  return {
    id: 'preview-cart',
    checkoutUrl: null,
    totalQuantity,
    subtotal,
    currencyCode: 'AED',
    lines: lines.map((l) => ({ ...l, lineTotal: l.price * l.quantity })),
    source: 'preview',
  };
}

/**
 * Loads existing cart from Shopify Storefront API (or localStorage preview cart).
 */
export async function loadCart() {
  const cartId = localStorage.getItem(SHOPIFY_CART_ID_KEY);

  try {
    if (!cartId) {
      // Probe if Shopify is configured by creating or checking nothing; wait until first add,
      // or read preview cart if not configured.
      return { cart: readPreviewCart(), mode: 'unknown' };
    }

    const data = await storefrontRequest(GET_CART_QUERY, { cartId });
    if (data?.cart) {
      return { cart: normalizeShopifyCart(data.cart), mode: 'shopify' };
    }

    localStorage.removeItem(SHOPIFY_CART_ID_KEY);
    return { cart: { ...EMPTY_CART, source: 'shopify' }, mode: 'shopify' };
  } catch (err) {
    if (err instanceof ShopifyNotConfiguredError) {
      return { cart: readPreviewCart(), mode: 'preview' };
    }
    return { cart: readPreviewCart(), mode: 'preview' };
  }
}

/**
 * Adds a variant line item to Shopify Cart (or Preview Cart if Shopify is unconfigured).
 */
export async function addItemToCart({ product, variant, quantity = 1 }) {
  const cartId = localStorage.getItem(SHOPIFY_CART_ID_KEY);

  try {
    let data;
    if (cartId) {
      data = await storefrontRequest(ADD_CART_LINES_MUTATION, {
        cartId,
        lines: [{ merchandiseId: variant.id, quantity }],
      });
      const userErrors = data?.cartLinesAdd?.userErrors;
      if (userErrors?.length) throw new Error(userErrors[0].message);
      return { cart: normalizeShopifyCart(data.cartLinesAdd.cart), mode: 'shopify' };
    } else {
      data = await storefrontRequest(CREATE_CART_MUTATION, {
        input: { lines: [{ merchandiseId: variant.id, quantity }] },
      });
      const userErrors = data?.cartCreate?.userErrors;
      if (userErrors?.length) throw new Error(userErrors[0].message);
      const cart = normalizeShopifyCart(data.cartCreate.cart);
      localStorage.setItem(SHOPIFY_CART_ID_KEY, cart.id);
      return { cart, mode: 'shopify' };
    }
  } catch (err) {
    if (err instanceof ShopifyNotConfiguredError) {
      const current = readPreviewCart().lines;
      const existingIdx = current.findIndex((l) => l.variantId === variant.id);
      let nextLines;
      if (existingIdx >= 0) {
        nextLines = current.map((l, idx) =>
          idx === existingIdx ? { ...l, quantity: l.quantity + quantity } : l
        );
      } else {
        nextLines = [
          ...current,
          {
            id: `preview-line-${variant.id}`,
            variantId: variant.id,
            quantity,
            title: product.title,
            handle: product.handle,
            variantTitle: variant.title,
            selectedOptions: variant.selectedOptions,
            price: variant.price,
            currencyCode: variant.currencyCode || 'AED',
            image: variant.image || product.images?.[0]?.url || '',
          },
        ];
      }
      return { cart: writePreviewCart(nextLines), mode: 'preview' };
    }
    throw err;
  }
}

/**
 * Updates quantity for a cart line item.
 */
export async function updateCartLineQuantity({ lineId, quantity }) {
  if (quantity <= 0) {
    return removeCartLine({ lineId });
  }

  const cartId = localStorage.getItem(SHOPIFY_CART_ID_KEY);
  try {
    if (!cartId) throw new ShopifyNotConfiguredError();
    const data = await storefrontRequest(UPDATE_CART_LINES_MUTATION, {
      cartId,
      lines: [{ id: lineId, quantity }],
    });
    const userErrors = data?.cartLinesUpdate?.userErrors;
    if (userErrors?.length) throw new Error(userErrors[0].message);
    return { cart: normalizeShopifyCart(data.cartLinesUpdate.cart), mode: 'shopify' };
  } catch (err) {
    if (err instanceof ShopifyNotConfiguredError) {
      const current = readPreviewCart().lines;
      const nextLines = current.map((l) =>
        l.id === lineId ? { ...l, quantity } : l
      );
      return { cart: writePreviewCart(nextLines), mode: 'preview' };
    }
    throw err;
  }
}

/**
 * Removes a line item from the cart.
 */
export async function removeCartLine({ lineId }) {
  const cartId = localStorage.getItem(SHOPIFY_CART_ID_KEY);
  try {
    if (!cartId) throw new ShopifyNotConfiguredError();
    const data = await storefrontRequest(REMOVE_CART_LINES_MUTATION, {
      cartId,
      lineIds: [lineId],
    });
    const userErrors = data?.cartLinesRemove?.userErrors;
    if (userErrors?.length) throw new Error(userErrors[0].message);
    return { cart: normalizeShopifyCart(data.cartLinesRemove.cart), mode: 'shopify' };
  } catch (err) {
    if (err instanceof ShopifyNotConfiguredError) {
      const current = readPreviewCart().lines;
      const nextLines = current.filter((l) => l.id !== lineId);
      return { cart: writePreviewCart(nextLines), mode: 'preview' };
    }
    throw err;
  }
}
