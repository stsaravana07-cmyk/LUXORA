import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { fetchProducts } from '../services/catalogService';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import './ShopPage.css';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'popular', label: 'Most Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { setStoreMode } = useStore();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedGender, setSelectedGender] = useState('all');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    const q = searchParams.get('q') || '';
    setSearchQuery(q);
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    fetchProducts({ sort: sortBy })
      .then(({ products: list, mode }) => {
        if (!active) return;
        setProducts(list);
        setStoreMode(mode);
      })
      .catch((err) => {
        if (active) setError(err.message || 'Failed to load catalog');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [sortBy, setStoreMode]);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category).filter(Boolean)));
    return ['All', ...unique];
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      const matchesCategory =
        selectedCategory === 'All' || p.category === selectedCategory;
      const matchesGender =
        selectedGender === 'all' ||
        p.gender === selectedGender ||
        p.gender === 'unisex';
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.tags?.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesGender && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'popular') {
      return [...list].sort((a, b) => (b.popularity || 0) - (a.popularity || 0));
    }
    return list;
  }, [products, searchQuery, selectedCategory, selectedGender, sortBy]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedGender('all');
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <div className="shop-page">
      <section className="page-header shop-page-header">
        <div className="container shop-header-split">
          <div className="page-header-inner">
            <span className="eyebrow">Ready-to-Wear &amp; Leather Goods</span>
            <h1 className="section-heading">All Collections</h1>
          </div>
          <p className="page-subtitle shop-header-desc">
            Architectural outerwear, tailored suiting, and fine knitwear crafted
            in natural European fibers.
          </p>
        </div>
      </section>

      <section className="shop-catalog-section">
        <div className="container">
          {/* Controls Toolbar */}
          <div className="shop-toolbar">
            <div className="shop-search-box">
              <Search size={16} strokeWidth={1.5} />
              <input
                type="search"
                placeholder="Search by garment, material, or style..."
                value={searchQuery}
                onChange={(e) => {
                  const val = e.target.value;
                  setSearchQuery(val);
                  if (val) {
                    setSearchParams({ q: val });
                  } else {
                    setSearchParams({});
                  }
                }}
                aria-label="Filter products by keyword"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setSearchParams({});
                  }}
                  aria-label="Clear search"
                >
                  <X size={14} />
                </button>
              )}
            </div>

            <div className="shop-filters-right">
              <div className="gender-pills" role="group" aria-label="Filter by collection">
                {[
                  { id: 'all', label: 'All' },
                  { id: 'women', label: 'Women' },
                  { id: 'men', label: 'Men' },
                ].map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    className={`filter-pill ${selectedGender === g.id ? 'is-active' : ''}`}
                    onClick={() => setSelectedGender(g.id)}
                  >
                    {g.label}
                  </button>
                ))}
              </div>

              <label className="sort-select-wrap">
                <SlidersHorizontal size={14} strokeWidth={1.5} />
                <span className="sr-only">Sort products</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {/* Category Pills */}
          <div className="category-bar" role="group" aria-label="Filter by category">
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
            <span className="results-count">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'piece' : 'pieces'}
            </span>
          </div>

          {/* Content States */}
          {loading ? (
            <div className="product-grid">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                <div key={n} className="skeleton-card">
                  <div className="skeleton-box" style={{ aspectRatio: '3 / 4' }} />
                  <div className="skeleton-box" style={{ height: '14px', width: '45%' }} />
                  <div className="skeleton-box" style={{ height: '18px', width: '80%' }} />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="state-box" role="alert">
              <h3>Unable to Load Collection</h3>
              <p>{error}</p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => window.location.reload()}
              >
                Retry
              </button>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="state-box">
              <h3>No Matching Pieces</h3>
              <p>
                No garments matched your current filters. Adjust your search or
                reset filters to view the full collection.
              </p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={resetFilters}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
