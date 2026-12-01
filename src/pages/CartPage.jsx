import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, Lock } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPrice } from '../utils/formatters';
import './CartPage.css';

export default function CartPage() {
  const { cart, cartLoading, cartUpdating, storeMode, updateLineQuantity, removeLine } =
    useStore();

  const handleShopifyCheckout = () => {
    if (cart.checkoutUrl) {
      window.location.href = cart.checkoutUrl;
    }
  };

  return (
    <div className="cart-page">
      <section className="page-header">
        <div className="container page-header-inner">
          <span className="eyebrow">Your Selection</span>
          <h1 className="section-heading">Shopping Bag</h1>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          {cartLoading ? (
            <div className="state-box">
              <p>Loading your shopping bag...</p>
            </div>
          ) : cart.lines.length === 0 ? (
            <div className="state-box">
              <h3>Your Shopping Bag is Empty</h3>
              <p>
                Explore our latest outerwear, tailoring, and leather goods to
                begin your selection.
              </p>
              <Link to="/shop" className="btn btn-primary">
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="cart-page-grid">
              <div className="cart-items-col">
                <div className="cart-table-header">
                  <span>Garment</span>
                  <span>Quantity</span>
                  <span>Total</span>
                </div>

                {cart.lines.map((line) => (
                  <div key={line.id} className="cart-page-row">
                    <div className="cart-row-product">
                      <Link to={`/product/${line.handle}`} className="cart-row-img">
                        <img src={line.image} alt={line.title} />
                      </Link>
                      <div>
                        <Link to={`/product/${line.handle}`} className="cart-row-title">
                          {line.title}
                        </Link>
                        {line.variantTitle && line.variantTitle !== 'Default Title' && (
                          <p className="cart-row-variant">{line.variantTitle}</p>
                        )}
                        <p className="cart-row-unit">
                          {formatPrice(line.price, line.currencyCode)}
                        </p>
                      </div>
                    </div>

                    <div className="cart-row-qty">
                      <div className="qty-control">
                        <button
                          type="button"
                          onClick={() => updateLineQuantity(line.id, line.quantity - 1)}
                          disabled={cartUpdating}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={12} />
                        </button>
                        <span>{line.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateLineQuantity(line.id, line.quantity + 1)}
                          disabled={cartUpdating}
                          aria-label="Increase quantity"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <button
                        type="button"
                        className="cart-row-remove"
                        onClick={() => removeLine(line.id)}
                        disabled={cartUpdating}
                      >
                        <Trash2 size={14} /> Remove
                      </button>
                    </div>

                    <div className="cart-row-total">
                      {formatPrice(
                        line.lineTotal ?? line.price * line.quantity,
                        line.currencyCode
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <aside className="cart-summary-card">
                <h2 className="cart-summary-heading">Order Summary</h2>

                <div className="summary-line">
                  <span>Subtotal ({cart.totalQuantity} items)</span>
                  <span>{formatPrice(cart.subtotal, cart.currencyCode)}</span>
                </div>
                <div className="summary-line">
                  <span>Courier Shipping</span>
                  <span>Complimentary</span>
                </div>

                <div className="summary-total-line">
                  <span>Estimated Total</span>
                  <span className="summary-total-amount">
                    {formatPrice(cart.subtotal, cart.currencyCode)}
                  </span>
                </div>

                {storeMode === 'shopify' && cart.checkoutUrl ? (
                  <button
                    type="button"
                    className="btn btn-primary btn-full"
                    onClick={handleShopifyCheckout}
                    disabled={cartUpdating}
                  >
                    <Lock size={14} /> Proceed to Shopify Checkout
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary btn-full"
                    disabled
                    title="Hosted checkout activates when connected to a live Shopify store"
                  >
                    <Lock size={14} /> Proceed to Checkout
                  </button>
                )}

                <Link to="/shop" className="btn btn-secondary btn-full">
                  Continue Shopping
                </Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
