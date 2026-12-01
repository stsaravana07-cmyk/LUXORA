import { Link } from 'react-router-dom';
import { Heart, Eye } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice, getColorHex } from '../utils/formatters';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { toggleWishlist, isInWishlist, setQuickViewProduct } = useStore();
  const saved = isInWishlist(product.handle);

  const primaryImage = product.images?.[0]?.url || '';
  const secondaryImage = product.images?.[1]?.url || '';
  const colorOption = product.options?.find(
    (opt) => opt.name.toLowerCase() === 'color'
  );
  const sizeOption = product.options?.find(
    (opt) => opt.name.toLowerCase() === 'size'
  );
  const isAtelier = product.tags?.some((t) =>
    ['atelier', 'new-arrivals'].includes(t.toLowerCase())
  );

  return (
    <article className="product-card">
      <div className="product-card-media">
        {isAtelier && <span className="product-badge">Atelier</span>}

        <Link
          to={`/product/${product.handle}`}
          className="product-card-img-link"
          aria-label={product.title}
        >
          <img
            src={primaryImage}
            alt={product.images?.[0]?.alt || product.title}
            className="product-img-primary"
            loading="lazy"
          />
          {secondaryImage && (
            <img
              src={secondaryImage}
              alt=""
              className="product-img-secondary"
              loading="lazy"
              aria-hidden="true"
            />
          )}
        </Link>

        <button
          type="button"
          className={`wishlist-toggle-btn ${saved ? 'is-saved' : ''}`}
          onClick={() => toggleWishlist(product)}
          aria-label={
            saved
              ? `Remove ${product.title} from wishlist`
              : `Save ${product.title} to wishlist`
          }
          aria-pressed={saved}
        >
          <Heart
            size={15}
            strokeWidth={1.5}
            fill={saved ? 'currentColor' : 'none'}
          />
        </button>

        {product.variants?.length > 0 && (
          <div className="card-hover-bar">
            {sizeOption?.values?.length > 0 && (
              <span className="card-sizes-preview">
                {sizeOption.values.join(' · ')}
              </span>
            )}
            <button
              type="button"
              className="quick-view-btn"
              onClick={() => setQuickViewProduct(product)}
              aria-label={`Quick view ${product.title}`}
            >
              <Eye size={13} strokeWidth={1.5} />
              <span>Quick View</span>
            </button>
          </div>
        )}
      </div>

      <div className="product-card-info">
        <div className="product-card-meta">
          <span className="product-card-category">{product.category}</span>
          {colorOption?.values?.length > 0 && (
            <div className="product-card-swatches" aria-label="Available colors">
              {colorOption.values.slice(0, 3).map((color) => (
                <span
                  key={color}
                  className="swatch-dot"
                  style={{ backgroundColor: getColorHex(color) }}
                  title={color}
                />
              ))}
            </div>
          )}
        </div>

        <Link to={`/product/${product.handle}`} className="product-card-title">
          {product.title}
        </Link>

        <p className="product-card-price">
          {formatPrice(product.price, product.currencyCode)}
        </p>
      </div>
    </article>
  );
}
