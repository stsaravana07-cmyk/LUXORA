# LUXORA — Luxury Fashion eCommerce Storefront

A production-quality luxury fashion eCommerce storefront and Shopify Online Store 2.0 theme built with **React**, **Shopify Storefront API (GraphQL)**, **Shopify Liquid**, and **Vercel Serverless Functions**.

---

## Architecture Overview

LUXORA is structured into two complementary layers:

1. **Headless React Storefront (`src/` + `api/shopify.js`)**
   - Connects to the **Shopify Storefront API (`2025-01`)** via a secure Vercel serverless proxy (`/api/shopify.js`) so `SHOPIFY_STOREFRONT_ACCESS_TOKEN` remains server-side.
   - Implements real GraphQL queries for products, collections (`women`, `men`), product details, and **Shopify Cart API** mutations (`cartCreate`, `cartLinesAdd`, `cartLinesUpdate`, `cartLinesRemove`) with hosted Shopify `checkoutUrl` redirection.
   - **Clear Separation of Preview vs. Live Mode**: When Shopify credentials are not configured in the environment, the storefront automatically operates in **Preview Catalog Mode** (`src/data/previewCatalog.js`) and surfaces an explicit status indicator in the header and cart—never faking payment processing.

2. **Shopify Online Store 2.0 Liquid Theme (`shopify-theme/`)**
   - Standards-compliant Liquid theme (`layout/theme.liquid`, `sections/`, `snippets/`, `templates/*.json`, `config/settings_schema.json`, `assets/luxora-theme.css`) matching LUXORA's black, white, ivory, and beige design system.

---

## Features

- **Pages**: Home, Shop All, Women's Collection, Men's Collection, Product Details, Shopping Cart, Wishlist, About Us (Atelier), Contact.
- **Catalog & Discovery**: Live search overlay, keyword filtering, category tabs, gender/collection filters, and sorting by Featured, Popularity, and Price.
- **Product Details**: Multi-image gallery, dynamic Color swatches and Size selectors, variant availability resolution, fabric/care accordions.
- **Cart & Wishlist**: Slide-over Shopping Bag drawer + full Cart page, quantity updates, subtotal calculation, persistent `localStorage` wishlist & Shopify Cart ID.

---

## Shopify Setup Guide

1. In your **Shopify Admin**, go to **Settings → Apps and sales channels → Develop apps**.
2. Create an app (e.g., `LUXORA Headless Storefront`) and configure **Storefront API scopes**:
   - `unauthenticated_read_product_listings`
   - `unauthenticated_read_product_inventory`
   - `unauthenticated_read_checkouts`
   - `unauthenticated_write_checkouts`
3. Install the app and copy the **Storefront API access token**.
4. Create collections with handles `women` and `men` in Shopify Admin so `/collections/women` and `/collections/men` resolve directly.

---

## Local Development

```bash
npm install
cp .env.example .env
# Fill in SHOPIFY_STORE_DOMAIN and SHOPIFY_STOREFRONT_ACCESS_TOKEN (or VITE_ equivalents for Vite-only dev)
npm run dev
```

For testing the `/api/shopify.js` serverless proxy locally, use Vercel CLI:

```bash
vercel dev
```

---

## Deploying to Vercel

1. Push this repository to GitHub.
2. Import the repository in **Vercel**.
3. Add Environment Variables in Vercel Project Settings:
   - `SHOPIFY_STORE_DOMAIN`
   - `SHOPIFY_STOREFRONT_ACCESS_TOKEN`
   - `SHOPIFY_API_VERSION` (`2025-01`)
4. Deploy. `vercel.json` handles SPA routing and `/api/shopify` serverless execution.

---

## Deploying the Liquid Theme to Shopify

```bash
cd shopify-theme
shopify theme dev --store your-store-name.myshopify.com
shopify theme push
```
