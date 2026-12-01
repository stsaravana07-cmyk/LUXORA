import { Link } from 'react-router-dom';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';

export default function WishlistPage() {
  const { wishlist, addToCart, toggleWishlist } = useStore();

  return (
    <div className="wishlist-page">
      <section className="page-header">
        <div className="container page-header-inner">
          <span className="eyebrow">Saved Selection</span>
          <h1 className="section-heading">Wishlist</h1>
          <p className="page-subtitle">
            Your curated archive of LUXORA garments, persisted across visits.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container">
          {wishlist.length === 0 ? (
            <div className="state-box">
              <h3>Your Wishlist is Empty</h3>
              <p>
                Save pieces while exploring our collections to revisit or add
                them to your bag later.
              </p>
              <Link to="/shop" className="btn btn-primary">
                Explore Collections
              </Link>
            </div>
          ) : (
            <div className="product-grid">
              {wishlist.map((product) => {
                const defaultVariant = product.variants?.[0];
                return (
                  <div
                    key={product.handle}
                    style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}
                  >
                    <ProductCard product={product} />
                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                      {defaultVariant && (
                        <button
                          type="button"
                          className="btn btn-primary"
                          style={{ flex: 1, padding: '0.65rem 1rem' }}
                          onClick={() =>
                            addToCart({
                              product,
                              variant: defaultVariant,
                              quantity: 1,
                            })
                          }
                        >
                          Move to Bag
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn btn-secondary"
                        style={{ padding: '0.65rem 1rem' }}
                        onClick={() => toggleWishlist(product)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
