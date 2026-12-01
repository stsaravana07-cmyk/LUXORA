/**
 * LUXORA Catalog Preview Data
 *
 * Used ONLY when Shopify Storefront API credentials (SHOPIFY_STORE_DOMAIN and
 * SHOPIFY_STOREFRONT_ACCESS_TOKEN) are not configured. Every item follows the
 * exact normalized shape returned by `normalizeShopifyProduct`.
 */

function buildVariants(handle, price, colors, sizes, image) {
  const variants = [];
  for (const color of colors) {
    for (const size of sizes) {
      variants.push({
        id: `preview-var-${handle}-${color.toLowerCase()}-${size.toLowerCase()}`,
        title: `${color} / ${size}`,
        availableForSale: true,
        price,
        currencyCode: 'AED',
        compareAtPrice: null,
        selectedOptions: [
          { name: 'Color', value: color },
          { name: 'Size', value: size },
        ],
        image,
      });
    }
  }
  return variants;
}

export const PREVIEW_CATALOG = [
  {
    id: 'preview-prod-1',
    handle: 'atelier-double-breasted-wool-trench',
    title: 'Atelier Double-Breasted Wool Trench',
    description:
      'Cut in an architectural silhouette from double-faced Italian wool-gabardine. Finished with horn buttons, a detachable storm lapel, and a tonal waist belt for effortless drape.',
    category: 'Outerwear',
    gender: 'women',
    popularity: 98,
    tags: ['women', 'outerwear', 'new-arrivals', 'atelier'],
    availableForSale: true,
    price: 3450,
    currencyCode: 'AED',
    fabric: '100% Virgin Wool Gabardine (Italy)',
    care: 'Specialist dry clean only',
    images: [
      { id: 'img-1a', url: '/images/product-trench.jpg', alt: 'Atelier Double-Breasted Wool Trench in Ivory' },
    ],
    options: [
      { id: 'opt-color', name: 'Color', values: ['Ivory', 'Sand', 'Obsidian'] },
      { id: 'opt-size', name: 'Size', values: ['XS', 'S', 'M', 'L'] },
    ],
    variants: buildVariants('atelier-trench', 3450, ['Ivory', 'Sand', 'Obsidian'], ['XS', 'S', 'M', 'L'], '/images/product-trench.jpg'),
    source: 'preview',
  },
  {
    id: 'preview-prod-2',
    handle: 'tailored-virgin-wool-blazer',
    title: 'Tailored Virgin Wool Blazer',
    description:
      'Single-breasted blazer crafted from breathable superfine virgin wool with a softly structured shoulder, welt chest pocket, and full cupro lining.',
    category: 'Tailoring',
    gender: 'men',
    popularity: 95,
    tags: ['men', 'tailoring', 'bestseller'],
    availableForSale: true,
    price: 2890,
    currencyCode: 'AED',
    fabric: '100% Superfine Virgin Wool; 100% Cupro lining',
    care: 'Dry clean only',
    images: [
      { id: 'img-2a', url: '/images/product-blazer.jpg', alt: 'Tailored Virgin Wool Blazer in Obsidian' },
    ],
    options: [
      { id: 'opt-color', name: 'Color', values: ['Obsidian', 'Charcoal'] },
      { id: 'opt-size', name: 'Size', values: ['S', 'M', 'L', 'XL'] },
    ],
    variants: buildVariants('virgin-wool-blazer', 2890, ['Obsidian', 'Charcoal'], ['S', 'M', 'L', 'XL'], '/images/product-blazer.jpg'),
    source: 'preview',
  },
  {
    id: 'preview-prod-3',
    handle: 'ribbed-cashmere-crewneck-knit',
    title: 'Ribbed Cashmere Crewneck Knit',
    description:
      'Spun from Grade-A Inner Mongolian cashmere in a medium-gauge fisherman rib. Relaxed dropped shoulders and tubular-knit trims offer enduring warmth and softness.',
    category: 'Knitwear',
    gender: 'women',
    popularity: 92,
    tags: ['women', 'knitwear', 'essentials'],
    availableForSale: true,
    price: 1750,
    currencyCode: 'AED',
    fabric: '100% Grade-A Cashmere',
    care: 'Hand wash cold or specialist dry clean',
    images: [
      { id: 'img-3a', url: '/images/product-knit.jpg', alt: 'Ribbed Cashmere Crewneck Knit in Sand' },
    ],
    options: [
      { id: 'opt-color', name: 'Color', values: ['Sand', 'Ivory', 'Obsidian'] },
      { id: 'opt-size', name: 'Size', values: ['XS', 'S', 'M', 'L'] },
    ],
    variants: buildVariants('cashmere-knit', 1750, ['Sand', 'Ivory', 'Obsidian'], ['XS', 'S', 'M', 'L'], '/images/product-knit.jpg'),
    source: 'preview',
  },
  {
    id: 'preview-prod-4',
    handle: 'pleated-wide-leg-wool-trousers',
    title: 'Pleated Wide-Leg Wool Trousers',
    description:
      'High-waisted tailored trousers featuring deep double front pleats, concealed hook-and-bar closure, and a fluid wide leg that elongates the silhouette.',
    category: 'Trousers',
    gender: 'men',
    popularity: 89,
    tags: ['men', 'trousers', 'tailoring'],
    availableForSale: true,
    price: 1490,
    currencyCode: 'AED',
    fabric: '96% Virgin Wool, 4% Elastane',
    care: 'Dry clean only',
    images: [
      { id: 'img-4a', url: '/images/product-trousers.jpg', alt: 'Pleated Wide-Leg Wool Trousers in Charcoal' },
    ],
    options: [
      { id: 'opt-color', name: 'Color', values: ['Charcoal', 'Obsidian', 'Taupe'] },
      { id: 'opt-size', name: 'Size', values: ['S', 'M', 'L', 'XL'] },
    ],
    variants: buildVariants('pleated-trousers', 1490, ['Charcoal', 'Obsidian', 'Taupe'], ['S', 'M', 'L', 'XL'], '/images/product-trousers.jpg'),
    source: 'preview',
  },
  {
    id: 'preview-prod-5',
    handle: 'mulberry-silk-relaxed-shirt',
    title: 'Mulberry Silk Relaxed Shirt',
    description:
      'Lustrous 22-momme mulberry silk crêpe de chine shirt with a concealed mother-of-pearl placket, curved hem, and elongated French-inspired cuffs.',
    category: 'Shirts & Blouses',
    gender: 'women',
    popularity: 94,
    tags: ['women', 'shirts', 'essentials'],
    availableForSale: true,
    price: 1620,
    currencyCode: 'AED',
    fabric: '100% 22-Momme Mulberry Silk',
    care: 'Dry clean or delicate hand wash',
    images: [
      { id: 'img-5a', url: '/images/product-silk-shirt.jpg', alt: 'Mulberry Silk Relaxed Shirt in Ivory' },
    ],
    options: [
      { id: 'opt-color', name: 'Color', values: ['Ivory', 'Ecru', 'Obsidian'] },
      { id: 'opt-size', name: 'Size', values: ['XS', 'S', 'M', 'L'] },
    ],
    variants: buildVariants('silk-shirt', 1620, ['Ivory', 'Ecru', 'Obsidian'], ['XS', 'S', 'M', 'L'], '/images/product-silk-shirt.jpg'),
    source: 'preview',
  },
  {
    id: 'preview-prod-6',
    handle: 'architectural-calfskin-tote',
    title: 'Architectural Calfskin Tote',
    description:
      'Handcrafted in Italy from full-grain vegetable-tanned calfskin leather. Features clean architectural gussets, suede-lined interior, and discreet debossed branding.',
    category: 'Accessories',
    gender: 'unisex',
    popularity: 96,
    tags: ['women', 'men', 'accessories', 'leather'],
    availableForSale: true,
    price: 4200,
    currencyCode: 'AED',
    fabric: '100% Full-Grain Italian Calfskin',
    care: 'Wipe with soft dry cloth; store in dust bag',
    images: [
      { id: 'img-6a', url: '/images/product-bag.jpg', alt: 'Architectural Calfskin Tote in Obsidian' },
    ],
    options: [
      { id: 'opt-color', name: 'Color', values: ['Obsidian', 'Espresso', 'Sand'] },
      { id: 'opt-size', name: 'Size', values: ['One Size'] },
    ],
    variants: buildVariants('calfskin-tote', 4200, ['Obsidian', 'Espresso', 'Sand'], ['One Size'], '/images/product-bag.jpg'),
    source: 'preview',
  },
  {
    id: 'preview-prod-7',
    handle: 'structured-cashmere-overcoat',
    title: 'Structured Cashmere Overcoat',
    description:
      'Full-length tailored overcoat in brushed cashmere-wool blend. Designed with sharp peak lapels, concealed horn-button placket, and deep welt pockets.',
    category: 'Outerwear',
    gender: 'men',
    popularity: 97,
    tags: ['men', 'outerwear', 'atelier'],
    availableForSale: true,
    price: 4650,
    currencyCode: 'AED',
    fabric: '70% Virgin Wool, 30% Cashmere',
    care: 'Specialist dry clean only',
    images: [
      { id: 'img-7a', url: '/images/men-collection.jpg', alt: 'Structured Cashmere Overcoat in Obsidian' },
    ],
    options: [
      { id: 'opt-color', name: 'Color', values: ['Obsidian', 'Camel'] },
      { id: 'opt-size', name: 'Size', values: ['S', 'M', 'L', 'XL'] },
    ],
    variants: buildVariants('cashmere-overcoat', 4650, ['Obsidian', 'Camel'], ['S', 'M', 'L', 'XL'], '/images/men-collection.jpg'),
    source: 'preview',
  },
  {
    id: 'preview-prod-8',
    handle: 'draped-sand-wide-trousers',
    title: 'Draped Sand Wide-Leg Trousers',
    description:
      'Fluid high-rise trousers tailored from lightweight Japanese wool-silk suiting in warm desert sand. Effortless movement from day to evening.',
    category: 'Trousers',
    gender: 'women',
    popularity: 90,
    tags: ['women', 'trousers', 'essentials'],
    availableForSale: true,
    price: 1580,
    currencyCode: 'AED',
    fabric: '78% Wool, 22% Silk',
    care: 'Dry clean only',
    images: [
      { id: 'img-8a', url: '/images/women-collection.jpg', alt: 'Draped Sand Wide-Leg Trousers' },
    ],
    options: [
      { id: 'opt-color', name: 'Color', values: ['Sand', 'Ivory', 'Obsidian'] },
      { id: 'opt-size', name: 'Size', values: ['XS', 'S', 'M', 'L'] },
    ],
    variants: buildVariants('draped-sand-trousers', 1580, ['Sand', 'Ivory', 'Obsidian'], ['XS', 'S', 'M', 'L'], '/images/women-collection.jpg'),
    source: 'preview',
  },
  {
    id: 'preview-prod-9',
    handle: 'obsidian-champagne-automatic-watch',
    title: 'Obsidian & Champagne Gold Automatic Watch',
    description:
      'Swiss-assembled 39mm mechanical dress timepiece featuring a brushed 18k champagne-gold PVD case, matte obsidian dial, sapphire crystal, and hand-stitched alligator leather strap. Embedded with an NFC digital authenticity passport.',
    category: 'Watches',
    gender: 'unisex',
    popularity: 99,
    tags: ['women', 'men', 'watches', 'accessories', 'atelier'],
    availableForSale: true,
    price: 8900,
    currencyCode: 'AED',
    fabric: 'Brushed Champagne-Gold PVD Steel · Sapphire Crystal · Alligator Leather',
    care: '5 ATM water resistance · 5-year Swiss movement warranty',
    images: [
      { id: 'img-9a', url: '/images/product-watch.jpg', alt: 'Obsidian & Champagne Gold Automatic Watch' },
    ],
    options: [
      { id: 'opt-color', name: 'Color', values: ['Obsidian', 'Espresso'] },
      { id: 'opt-size', name: 'Size', values: ['39mm'] },
    ],
    variants: buildVariants('obsidian-watch', 8900, ['Obsidian', 'Espresso'], ['39mm'], '/images/product-watch.jpg'),
    source: 'preview',
  },
];
