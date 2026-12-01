import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import './Header.css';

const NAV_LINKS = [
  { to: '/shop', label: 'Shop All' },
  { to: '/collections/women', label: 'Women' },
  { to: '/collections/men', label: 'Men' },
  { to: '/collections/accessories', label: 'Watches' },
  { to: '/about', label: 'Atelier' },
  { to: '/contact', label: 'Contact' },
];

export default function Header() {
  const { cart, wishlist, storeMode, setIsCartOpen, setIsSearchOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  return (
    <>
      <div className="announcement-bar">
        <div className="container announcement-inner">
          <span>Complimentary Express Courier across UAE &amp; International</span>
          <span className="announcement-divider" aria-hidden="true">|</span>
          <span className="store-status-pill">
            <span
              className={`status-dot ${storeMode === 'shopify' ? 'is-live' : 'is-preview'}`}
              aria-hidden="true"
            />
            {storeMode === 'shopify'
              ? 'Shopify Storefront Connected'
              : 'Preview Catalog Mode'}
          </span>
        </div>
      </div>

      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner">
          <div className="header-left">
            <button
              type="button"
              className="icon-btn mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
            >
              <Menu size={20} strokeWidth={1.5} />
            </button>

            <nav className="desktop-nav" aria-label="Primary navigation">
              {NAV_LINKS.slice(0, 3).map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'is-active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <Link to="/" className="brand-wordmark" aria-label="LUXORA Home">
            LUXORA
          </Link>

          <div className="header-right">
            <nav className="desktop-nav desktop-nav-right" aria-label="Secondary navigation">
              {NAV_LINKS.slice(3).map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    `nav-link ${isActive ? 'is-active' : ''}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="header-actions">
              <button
                type="button"
                className="icon-btn"
                onClick={() => setIsSearchOpen(true)}
                aria-label="Search catalog"
              >
                <Search size={19} strokeWidth={1.5} />
              </button>

              <Link
                to="/wishlist"
                className="icon-btn badge-btn"
                aria-label={`Wishlist (${wishlist.length} items)`}
              >
                <Heart size={19} strokeWidth={1.5} />
                {wishlist.length > 0 && (
                  <span className="count-badge">{wishlist.length}</span>
                )}
              </Link>

              <button
                type="button"
                className="icon-btn badge-btn"
                onClick={() => setIsCartOpen(true)}
                aria-label={`Shopping bag (${cart.totalQuantity} items)`}
              >
                <ShoppingBag size={19} strokeWidth={1.5} />
                {cart.totalQuantity > 0 && (
                  <span className="count-badge">{cart.totalQuantity}</span>
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`mobile-drawer-backdrop ${mobileOpen ? 'is-open' : ''}`}
        onClick={() => setMobileOpen(false)}
        aria-hidden={!mobileOpen}
      />
      <aside
        className={`mobile-drawer ${mobileOpen ? 'is-open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!mobileOpen}
      >
        <div className="mobile-drawer-header">
          <span className="brand-wordmark">LUXORA</span>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={20} strokeWidth={1.5} />
          </button>
        </div>

        <nav className="mobile-nav-links">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `mobile-nav-link ${isActive ? 'is-active' : ''}`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink to="/wishlist" className="mobile-nav-link">
            Wishlist ({wishlist.length})
          </NavLink>
          <NavLink to="/cart" className="mobile-nav-link">
            Shopping Bag ({cart.totalQuantity})
          </NavLink>
        </nav>

        <div className="mobile-drawer-footer">
          <p className="eyebrow">Dubai Design District, Bldg 7</p>
          <p className="mobile-drawer-note">
            Private appointments &amp; bespoke tailoring available upon request.
          </p>
        </div>
      </aside>
    </>
  );
}
