import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { fetchProducts } from '../services/catalogService';
import { formatPrice } from '../utils/formatters';
import './SearchOverlay.css';

export default function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const [catalog, setCatalog] = useState([]);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!isSearchOpen) return;
    inputRef.current?.focus();
    fetchProducts()
      .then(({ products }) => setCatalog(products))
      .catch(() => {});
  }, [isSearchOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isSearchOpen, setIsSearchOpen]);

  if (!isSearchOpen) return null;

  const trimmed = query.trim().toLowerCase();
  const matches = trimmed
    ? catalog.filter(
        (p) =>
          p.title.toLowerCase().includes(trimmed) ||
          p.category.toLowerCase().includes(trimmed) ||
          p.tags?.some((t) => t.toLowerCase().includes(trimmed))
      )
    : catalog.slice(0, 4);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSearchOpen(false);
    navigate(`/shop${trimmed ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
  };

  return (
    <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Search catalog">
      <div className="search-overlay-backdrop" onClick={() => setIsSearchOpen(false)} />
      <div className="search-panel">
        <div className="container">
          <form className="search-form" onSubmit={handleSubmit}>
            <Search size={20} strokeWidth={1.5} className="search-icon" />
            <input
              ref={inputRef}
              type="search"
              className="search-input"
              placeholder="Search coats, cashmere, tailoring, leather..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search products"
            />
            <button
              type="button"
              className="icon-btn"
              onClick={() => setIsSearchOpen(false)}
              aria-label="Close search"
            >
              <X size={20} strokeWidth={1.5} />
            </button>
          </form>

          <div className="search-results-section">
            <div className="search-results-header">
              <span className="eyebrow">
                {trimmed ? `Results (${matches.length})` : 'Curated Highlights'}
              </span>
              {trimmed && matches.length > 0 && (
                <button type="submit" onClick={handleSubmit} className="search-view-all">
                  View all results <ArrowRight size={14} />
                </button>
              )}
            </div>

            {matches.length === 0 ? (
              <p className="search-empty">
                No pieces found matching &ldquo;{query}&rdquo;. Try &ldquo;wool&rdquo;, &ldquo;silk&rdquo;, or &ldquo;trench&rdquo;.
              </p>
            ) : (
              <div className="search-results-grid">
                {matches.slice(0, 4).map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.handle}`}
                    className="search-result-card"
                    onClick={() => setIsSearchOpen(false)}
                  >
                    <div className="search-result-img">
                      <img
                        src={product.images?.[0]?.url}
                        alt={product.title}
                        loading="lazy"
                      />
                    </div>
                    <div className="search-result-info">
                      <span className="search-result-cat">{product.category}</span>
                      <span className="search-result-title">{product.title}</span>
                      <span className="search-result-price">
                        {formatPrice(product.price, product.currencyCode)}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
