import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { X, Heart, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice, getColorHex } from '../utils/formatters';
import './QuickViewModal.css';

export default function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    cartUpdating,
    toggleWishlist,
    isInWishlist,
  } = useStore();

  const [selectedOptions, setSelectedOptions] = useState({});

  useEffect(() => {
    if (!quickViewProduct) return;
    const defaults = {};
    (quickViewProduct.options || []).forEach((opt) => {
      if (opt.values?.length) defaults[opt.name] = opt.values[0];
    });
    setSelectedOptions(defaults);
  }, [quickViewProduct]);

  useEffect(() => {
    if (!quickViewProduct) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setQuickViewProduct(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [quickViewProduct, setQuickViewProduct]);

  const activeVariant = useMemo(() => {
    if (!quickViewProduct?.variants?.length) return null;
    return (
      quickViewProduct.variants.find((v) =>
        v.selectedOptions.every((opt) => selectedOptions[opt.name] === opt.value)
      ) || quickViewProduct.variants[0]
    );
  }, [quickViewProduct, selectedOptions]);

  if (!quickViewProduct) return null;

  const saved = isInWishlist(quickViewProduct.handle);
  const price = activeVariant?.price ?? quickViewProduct.price;
  const currencyCode = activeVariant?.currencyCode || quickViewProduct.currencyCode;
  const canAdd = activeVariant
    ? activeVariant.availableForSale
    : quickViewProduct.availableForSale;

  const handleAdd = async () => {
    if (!activeVariant || !canAdd) return;
    await addToCart({ product: quickViewProduct, variant: activeVariant, quantity: 1 });
    setQuickViewProduct(null);
  };

  return (
    <div
      className="qv-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${quickViewProduct.title}`}
    >
      <div className="qv-backdrop" onClick={() => setQuickViewProduct(null)} />

      <div className="qv-dialog">
        <button
          type="button"
          className="qv-close-btn icon-btn"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
        >
          <X size={20} strokeWidth={1.5} />
        </button>

        <div className="qv-media">
          <img
            src={quickViewProduct.images?.[0]?.url || ''}
            alt={quickViewProduct.title}
          />
        </div>

        <div className="qv-content">
          <span className="eyebrow">{quickViewProduct.category}</span>
          <h2 className="qv-title">{quickViewProduct.title}</h2>
          <p className="qv-price">{formatPrice(price, currencyCode)}</p>

          {quickViewProduct.description && (
            <p className="qv-desc">{quickViewProduct.description}</p>
          )}

          <div className="qv-options">
            {(quickViewProduct.options || []).map((option) => {
              const isColor = option.name.toLowerCase() === 'color';
              const currentVal = selectedOptions[option.name];
              return (
                <div key={option.id || option.name} className="qv-option-group">
                  <div className="qv-option-head">
                    <span className="eyebrow">{option.name}</span>
                    <span className="qv-option-val">{currentVal}</span>
                  </div>
                  <div className="qv-option-list">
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

          <div className="qv-actions">
            <button
              type="button"
              className="btn btn-primary btn-full"
              onClick={handleAdd}
              disabled={!canAdd || cartUpdating}
            >
              {!canAdd
                ? 'Unavailable'
                : cartUpdating
                  ? 'Adding...'
                  : 'Add to Shopping Bag'}
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-full"
              onClick={() => toggleWishlist(quickViewProduct)}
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

          <Link
            to={`/product/${quickViewProduct.handle}`}
            className="qv-details-link"
            onClick={() => setQuickViewProduct(null)}
          >
            View Full Details <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
