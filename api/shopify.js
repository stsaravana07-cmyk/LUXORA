/**
 * Vercel Serverless Function: Shopify Storefront API Proxy
 *
 * Keeps SHOPIFY_STOREFRONT_ACCESS_TOKEN server-side so credentials are never
 * exposed in client-side JavaScript bundles.
 */

const DEFAULT_API_VERSION = '2025-01';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const storeDomain = process.env.SHOPIFY_STORE_DOMAIN;
  const storefrontToken = process.env.SHOPIFY_STOREFRONT_ACCESS_TOKEN;
  const apiVersion = process.env.SHOPIFY_API_VERSION || DEFAULT_API_VERSION;

  if (!storeDomain || !storefrontToken) {
    return res.status(503).json({
      configured: false,
      error:
        'Shopify Storefront API credentials are not configured. Set SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_ACCESS_TOKEN.',
    });
  }

  const { query, variables } = req.body || {};
  if (!query || typeof query !== 'string') {
    return res.status(400).json({ error: 'A valid GraphQL query string is required.' });
  }

  const cleanDomain = storeDomain.replace(/^https?:\/\//, '').replace(/\/+$/, '');
  const endpoint = `https://${cleanDomain}/api/${apiVersion}/graphql.json`;

  try {
    const shopifyRes = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Storefront-Access-Token': storefrontToken,
      },
      body: JSON.stringify({ query, variables: variables || {} }),
    });

    const payload = await shopifyRes.json();

    if (!shopifyRes.ok) {
      return res.status(shopifyRes.status).json({
        configured: true,
        error: 'Shopify Storefront API request failed',
        details: payload,
      });
    }

    return res.status(200).json({
      configured: true,
      ...payload,
    });
  } catch (err) {
    return res.status(502).json({
      configured: true,
      error: 'Unable to reach Shopify Storefront API',
      message: err instanceof Error ? err.message : 'Unknown error',
    });
  }
}
