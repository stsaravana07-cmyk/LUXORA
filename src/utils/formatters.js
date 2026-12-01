/**
 * Currency & display formatting utilities
 */

export function formatPrice(amount, currencyCode = 'AED') {
  const num = Number(amount);
  if (Number.isNaN(num)) return `${currencyCode} 0`;

  try {
    return new Intl.NumberFormat('en-AE', {
      style: 'currency',
      currency: currencyCode,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(num);
  } catch {
    return `${currencyCode} ${num.toLocaleString()}`;
  }
}

/**
 * Maps common luxury color names to refined hex swatches
 */
export function getColorHex(colorName = '') {
  const key = colorName.trim().toLowerCase();
  const palette = {
    obsidian: '#141414',
    black: '#141414',
    charcoal: '#333333',
    ivory: '#F5F2EB',
    'off-white': '#F7F5F0',
    ecru: '#EFECE6',
    cream: '#F3EFE6',
    sand: '#D8CFC2',
    beige: '#D4C8B8',
    camel: '#B89F82',
    taupe: '#9C8F82',
    stone: '#C4BCB0',
    espresso: '#3B2F2A',
  };
  return palette[key] || '#C4BCB0';
}
