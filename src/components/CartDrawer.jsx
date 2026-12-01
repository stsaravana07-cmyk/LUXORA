import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Minus, Plus, Trash2, ArrowRight, Lock } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/formatters';
import './CartDrawer.css';

export default function CartDrawer() {
  const {
    cart,
    cartUpdating,
    storeMode,
    isCartOpen,
    setIsCartOpen,
    updateLineQuantity,
    removeLine,
  } = useStore();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isCartOpen) setIsCartOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  const handleCheckout = () => {
    if (cart.checkoutUrl) {
      window.location.href = cart.checkoutUrl;
    }
  };

  return (
    <>
      <div
        className={`drawer-backdrop ${isCartOpen ? 'is-open' : ''}`}
        onClick={() => setIsCartOpen(false)}
        aria-hidden={!isCartOpen}
      />

      <aside
        className={`cart-drawer ${isCartOpen ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping Bag"
        aria-hidden={!isCartOpen}
      >
        <div className="cart-drawer-header">
          <div>
            <h2 className="cart-drawer-title">Shopping Bag</h2>
            <span className="cart-drawer-count">
              {cart.totalQuantity} {cart.totalQuantity === 1 ? 'item' : 'items'}
            </span>
          </div>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close shopping bag"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <div className="cart-drawer-body">
          {cart.lines.length === 0 ? (
            <div className="cart-empty">
              <p>Your shopping bag is currently empty.</p>
              <Link
                to="/shop"
                className="btn btn-secondary"
                onClick={() => setIsCartOpen(false)}
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="cart-lines">
              {cart.lines.map((line) => (
                <li key={line.id} className="cart-line-item">
                  <Link
                    to={`/product/${line.handle}`}
                    className="cart-line-img"
                    onClick={() => setIsCartOpen(false)}
                  >
                    <img src={line.image} alt={line.title} />
                  </Link>

                  <div className="cart-line-details">
                    <div className="cart-line-top">
                      <Link
                        to={`/product/${line.handle}`}
                        className="cart-line-title"
                        onClick={() => setIsCartOpen(false)}
                      >
                        {line.title}
                      </Link>
                      <button
                        type="button"
                        className="cart-remove-btn"
                        onClick={() => removeLine(line.id)}
                        disabled={cartUpdating}
                        aria-label={`Remove ${line.title}`}
                      >
                        <Trash2 size={14} strokeWidth={1.5} />
                      </button>
                    </div>

                    {line.variantTitle && line.variantTitle !== 'Default Title' && (
                      <p className="cart-line-variant">{line.variantTitle}</p>
                    )}

                    <div className="cart-line-bottom">
                      <div className="qty-control" aria-label="Quantity">
                        <button
                          type="button"
                          onClick={() =>
                            updateLineQuantity(line.id, line.quantity - 1)
                          }
                          disabled={cartUpdating}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span>{line.quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            updateLineQuantity(line.id, line.quantity + 1)
                          }
                          disabled={cartUpdating}
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <span className="cart-line-price">
                        {formatPrice(
                          line.lineTotal ?? line.price * line.quantity,
                          line.currencyCode
                        )}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cart.lines.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-subtotal-row">
              <span>Subtotal</span>
              <span className="cart-subtotal-value">
                {formatPrice(cart.subtotal, cart.currencyCode)}
              </span>
            </div>
            <p className="cart-tax-note">
              Complimentary express shipping. Taxes calculated at Shopify checkout.
            </p>

            {storeMode === 'shopify' && cart.checkoutUrl ? (
              <button
                type="button"
                className="btn btn-primary btn-full"
                onClick={handleCheckout}
                disabled={cartUpdating}
              >
                <Lock size={14} strokeWidth={1.6} />
                Proceed to Shopify Checkout
              </button>
            ) : (
              <Link
                to="/cart"
                className="btn btn-primary btn-full"
                onClick={() => setIsCartOpen(false)}
              >
                Review Shopping Bag <ArrowRight size={14} />
              </Link>
            )}

            <Link
              to="/cart"
              className="cart-view-bag-link"
              onClick={() => setIsCartOpen(false)}
            >
              View Full Shopping Bag
            </Link>
          </div>
        )}
      </aside>
    </>
  );
}
