import { useState, useEffect, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Heart, Check, ChevronDown, ArrowLeft } from 'lucide-react';
import { fetchProductByHandle, fetchProducts } from '../services/catalogService';
import { useStore } from '../context/StoreContext';
import { formatPrice, getColorHex } from '../utils/formatters';
import ProductCard from '../components/ProductCard';
import './ProductDetailPage.css';

export default function ProductDetailPage() {
  const { handle } = useParams();
  const { addToCart, cartUpdating, toggleWishlist, isInWishlist, setStoreMode } =
    useStore();

  const [product, setProduct] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState({});
  const [openAccordion, setOpenAccordion] = useState('fabric');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    setActiveImageIdx(0);

    Promise.all([fetchProductByHandle(handle), fetchProducts({ sort: 'popular' })])
      .then(([detailRes, listRes]) => {
        if (!active) return;
        setStoreMode(detailRes.mode);

        if (!detailRes.product) {
          setProduct(null);
          return;
        }

        const p = detailRes.product;
        setProduct(p);

        // Initialize default option selections
        const defaults = {};
        (p.options || []).forEach((opt) => {
          if (opt.values?.length) defaults[opt.name] = opt.values[0];
        });
        setSelectedOptions(defaults);

        setRelated(
          listRes.products.filter((item) => item.handle !== handle).slice(0, 4)
        );
      })
      .catch((err) => {
        if (active) setError(err.message || 'Unable to load product');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [handle, setStoreMode]);

  const activeVariant = useMemo(() => {
    if (!product?.variants?.length) return null;
    return (
      product.variants.find((v) =>
        v.selectedOptions.every(
          (opt) => selectedOptions[opt.name] === opt.value
        )
      ) || product.variants[0]
    );
  }, [product, selectedOptions]);

  if (loading) {
    return (
      <section className="page-section">
        <div className="container pdp-grid">
          <div className="skeleton-box" style={{ aspectRatio: '3 / 4' }} />
          <div className="pdp-info">
            <div className="skeleton-box" style={{ height: '14px', width: '30%' }} />
            <div className="skeleton-box" style={{ height: '38px', width: '80%' }} />
            <div className="skeleton-box" style={{ height: '24px', width: '25%' }} />
            <div className="skeleton-box" style={{ height: '110px', width: '100%' }} />
          </div>
        </div>
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="page-section">
        <div className="container state-box">
          <h3>{error ? 'Unable to Load Piece' : 'Piece Not Found'}</h3>
          <p>{error || 'This garment is no longer available in our current archive.'}</p>
          <Link to="/shop" className="btn btn-secondary">
            Return to Shop
          </Link>
        </div>
      </section>
    );
  }

  const saved = isInWishlist(product.handle);
  const images = product.images || [];
  const currentPrice = activeVariant?.price ?? product.price;
  const currencyCode = activeVariant?.currencyCode || product.currencyCode;
  const canAdd = activeVariant ? activeVariant.availableForSale : product.availableForSale;

  const handleAddToCart = () => {
    if (!activeVariant || !canAdd) return;
    addToCart({ product, variant: activeVariant, quantity: 1 });
  };

  return (
    <div className="pdp-page">
      <div className="container pdp-breadcrumb">
        <Link to="/shop" className="breadcrumb-back">
          <ArrowLeft size={14} /> Back to Collection
        </Link>
        <span className="breadcrumb-trail">
          <Link to="/">Home</Link> / <Link to="/shop">Shop</Link> /{' '}
          <span>{product.title}</span>
        </span>
      </div>

      <section className="container pdp-grid">
        {/* Image Gallery */}
        <div className="pdp-gallery">
          <div className="pdp-main-image">
            <img
              src={images[activeImageIdx]?.url || ''}
              alt={images[activeImageIdx]?.alt || product.title}
            />
          </div>
          {images.length > 1 && (
            <div className="pdp-thumbnails" role="list">
              {images.map((img, idx) => (
                <button
                  key={img.id || idx}
                  type="button"
                  className={`pdp-thumb ${idx === activeImageIdx ? 'is-active' : ''}`}
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View image ${idx + 1} of ${product.title}`}
                >
                  <img src={img.url} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Details & Variant Selection */}
        <div className="pdp-info">
          <span className="eyebrow">{product.category}</span>
          <h1 className="pdp-title">{product.title}</h1>
          <p className="pdp-price">{formatPrice(currentPrice, currencyCode)}</p>

          <p className="pdp-description">{product.description}</p>

          {/* Dynamic Options (Color, Size, etc.) */}
          <div className="pdp-options">
            {(product.options || []).map((option) => {
              const isColor = option.name.toLowerCase() === 'color';
              const currentVal = selectedOptions[option.name];

              return (
                <div key={option.id || option.name} className="pdp-option-group">
                  <div className="pdp-option-header">
                    <span className="eyebrow">{option.name}</span>
                    <span className="pdp-selected-value">{currentVal}</span>
                  </div>

                  <div className="pdp-option-values">
                    {option.values.map((val) => {
                      const active = currentVal === val;
                      if (isColor) {
                        return (
                          <button
                            key={val}
                            type="button"
                            className={`color-swatch-btn ${active ? 'is-active' : ''}`}
                            onClick={() =>
                              setSelectedOptions((prev) => ({
                                ...prev,
                                [option.name]: val,
                              }))
                            }
                            title={val}
                            aria-label={`Select color ${val}`}
                            aria-pressed={active}
                          >
                            <span
                              className="color-swatch-fill"
                              style={{ backgroundColor: getColorHex(val) }}
                            />
                          </button>
                        );
                      }

                      return (
                        <button
                          key={val}
                          type="button"
                          className={`size-btn ${active ? 'is-active' : ''}`}
                          onClick={() =>
                            setSelectedOptions((prev) => ({
                              ...prev,
                              [option.name]: val,
                            }))
                          }
                          aria-pressed={active}
                        >
                          {val}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Primary Actions */}
          <div className="pdp-actions">
            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={handleAddToCart}
              disabled={!canAdd || cartUpdating}
            >
              {!canAdd
                ? 'Currently Unavailable'
                : cartUpdating
                  ? 'Adding to Bag...'
                  : `Add to Shopping Bag — ${formatPrice(currentPrice, currencyCode)}`}
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-full"
              onClick={() => toggleWishlist(product)}
              aria-pressed={saved}
            >
              <Heart
                size={15}
                strokeWidth={1.5}
                fill={saved ? 'currentColor' : 'none'}
              />
              {saved ? 'Saved in Wishlist' : 'Save to Wishlist'}
            </button>
          </div>

          <div className="pdp-assurances">
            <span>
              <Check size={14} /> Complimentary express delivery in UAE
            </span>
            <span>
              <Check size={14} /> 14-day atelier returns &amp; exchanges
            </span>
          </div>

          {/* Accordions */}
          <div className="pdp-accordions">
            {[
              {
                id: 'fabric',
                title: 'Composition & Provenance',
                body:
                  product.fabric ||
                  'Crafted from traceable European natural fibers with signature LUXORA interior finishing.',
              },
              {
                id: 'care',
                title: 'Garment Care',
                body:
                  product.care ||
                  'Specialist dry clean only. Store on a wide cedar hanger in a breathable cotton garment bag.',
              },
              {
                id: 'shipping',
                title: 'Shipping & Concierge',
                body:
                  'Orders placed before 2:00 PM GST qualify for same-day courier dispatch across Dubai. International orders ship via DHL Express.',
              },
            ].map((item) => {
              const isOpen = openAccordion === item.id;
              return (
                <div key={item.id} className="accordion-item">
                  <button
                    type="button"
                    className="accordion-trigger"
                    onClick={() => setOpenAccordion(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.title}</span>
                    <ChevronDown
                      size={16}
                      className={`accordion-icon ${isOpen ? 'is-open' : ''}`}
                    />
                  </button>
                  {isOpen && <p className="accordion-body">{item.body}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Pieces */}
      {related.length > 0 && (
        <section className="page-section pdp-related">
          <div className="container">
            <div className="section-header-row">
              <div>
                <span className="eyebrow">Complete the Silhouette</span>
                <h2 className="section-heading">You May Also Consider</h2>
              </div>
            </div>
            <div className="product-grid">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
