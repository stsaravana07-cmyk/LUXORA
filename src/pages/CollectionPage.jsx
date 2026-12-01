import { useState, useEffect, useMemo } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import { fetchCollectionByHandle } from '../services/catalogService';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import './CollectionPage.css';

const COLLECTION_META = {
  women: {
    eyebrow: 'Womenswear Capsule',
    title: "Women's Collection",
    description:
      'Architectural outerwear, draped mulberry silk, and fluid wide-leg tailoring designed in neutral desert and obsidian tones.',
    bannerImage: '/images/women-collection.jpg',
  },
  men: {
    eyebrow: 'Menswear Capsule',
    title: "Men's Collection",
    description:
      'Sharp virgin-wool suiting, brushed cashmere overcoats, and refined everyday essentials crafted for enduring structure.',
    bannerImage: '/images/men-collection.jpg',
  },
  accessories: {
    eyebrow: 'Horology & Leather Goods',
    title: 'Watches & Accessories',
    description:
      'Swiss-assembled mechanical dress watches in brushed champagne gold alongside full-grain Italian calfskin leather goods.',
    bannerImage: '/images/accessories-banner.jpg',
    centerImage: true,
  },
};

export default function CollectionPage({ handle }) {
  const { setStoreMode } = useStore();
  const [products, setProducts] = useState([]);
  const [collectionInfo, setCollectionInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('featured');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const meta = COLLECTION_META[handle] || COLLECTION_META.women;

  useEffect(() => {
    let active = true;
    setLoading(true);
    setSelectedCategory('All');

    fetchCollectionByHandle(handle)
      .then(({ collection, products: items, mode }) => {
        if (!active) return;
        setStoreMode(mode);
        setCollectionInfo(collection);
        setProducts(items);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [handle, setStoreMode]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category).filter(Boolean)));
    return ['All', ...unique];
  }, [products]);

  const sortedProducts = useMemo(() => {
    const filtered =
      selectedCategory === 'All'
        ? products
        : products.filter((p) => p.category === selectedCategory);

    if (sortBy === 'price-asc') return [...filtered].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...filtered].sort((a, b) => b.price - a.price);
    if (sortBy === 'popular') {
      return [...filtered].sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
    }
    return filtered;
  }, [products, selectedCategory, sortBy]);

  return (
    <div className="collection-page">
      <section className="collection-hero">
        <div className="container collection-hero-grid">
          <div className="collection-hero-text">
            <span className="eyebrow">{meta.eyebrow}</span>
            <h1 className="section-heading">
              {collectionInfo?.title || meta.title}
            </h1>
            <p className="page-subtitle">
              {collectionInfo?.description || meta.description}
            </p>
          </div>
          <div className={`collection-hero-media ${meta.centerImage ? 'is-centered' : ''}`}>
            <img src={meta.bannerImage} alt={meta.title} />
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          <div className="collection-controls">
            <div className="category-bar collection-cat-bar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`category-tab ${selectedCategory === cat ? 'is-active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <label className="sort-select-wrap">
              <SlidersHorizontal size={14} strokeWidth={1.5} />
              <span className="sr-only">Sort collection</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort collection"
              >
                <option value="featured">Featured</option>
                <option value="popular">Most Popular</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>
          </div>

          {loading ? (
            <div className="product-grid">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="skeleton-card">
                  <div className="skeleton-box" style={{ aspectRatio: '3 / 4' }} />
                  <div className="skeleton-box" style={{ height: '14px', width: '40%' }} />
                  <div className="skeleton-box" style={{ height: '18px', width: '80%' }} />
                </div>
              ))}
            </div>
          ) : sortedProducts.length === 0 ? (
            <div className="state-box">
              <h3>Collection Updating</h3>
              <p>No pieces are currently assigned to this collection.</p>
            </div>
          ) : (
            <div className="product-grid">
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
