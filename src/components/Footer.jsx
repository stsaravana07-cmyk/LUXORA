import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle' | 'error' | 'subscribed'

  const handleSubscribe = (e) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setStatus('error');
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!consent) {
      setStatus('error');
      setErrorMsg('Please tick the permission box to receive offers and updates.');
      return;
    }
    setStatus('subscribed');
    setErrorMsg('');
    setEmail('');
    setConsent(false);
  };

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand-col">
          <Link to="/" className="footer-logo">
            LUXORA
          </Link>
          <p className="footer-tagline">
            Architectural tailoring and timeless essentials crafted in natural
            fibers. Designed in Dubai, produced with European heritage mills.
          </p>

          <div className="newsletter-block">
            <h3 className="eyebrow">Private Client Dispatch</h3>
            <p className="newsletter-desc">
              Receive early access to seasonal capsules and private salon events.
            </p>
            {status === 'subscribed' ? (
              <div className="newsletter-success" role="status">
                <Check size={15} />
                <span>Thank you. You are subscribed to LUXORA dispatches.</span>
              </div>
            ) : (
              <form className="newsletter-form-wrap" onSubmit={handleSubscribe} noValidate>
                <div className="newsletter-form">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === 'error') setStatus('idle');
                    }}
                    placeholder="Enter your email address"
                    aria-label="Email address for newsletter"
                  />
                  <button type="submit" aria-label="Subscribe to newsletter">
                    <ArrowRight size={16} strokeWidth={1.5} />
                  </button>
                </div>

                <label className="newsletter-consent">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      if (status === 'error') setStatus('idle');
                    }}
                  />
                  <span>
                    I agree to receive offers and private collection updates from LUXORA.
                  </span>
                </label>
              </form>
            )}
            {status === 'error' && (
              <p className="newsletter-error" role="alert">
                {errorMsg}
              </p>
            )}
          </div>
        </div>

        <div className="footer-links-col">
          <h4 className="eyebrow">Collections</h4>
          <ul>
            <li><Link to="/shop">All Ready-to-Wear</Link></li>
            <li><Link to="/collections/women">Women&apos;s Collection</Link></li>
            <li><Link to="/collections/men">Men&apos;s Collection</Link></li>
            <li><Link to="/wishlist">Saved Wishlist</Link></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4 className="eyebrow">The House</h4>
          <ul>
            <li><Link to="/about">Our Atelier</Link></li>
            <li><Link to="/contact">Client Concierge</Link></li>
            <li><Link to="/cart">Shopping Bag</Link></li>
            <li><Link to="/about#sustainability">Material Traceability</Link></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h4 className="eyebrow">Dubai Flagship</h4>
          <p className="footer-address">
            Dubai Design District (d3)<br />
            Building 7, Atelier 204<br />
            Dubai, United Arab Emirates<br />
            <br />
            concierge@luxora.example<br />
            +971 4 000 0000
          </p>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} LUXORA. All rights reserved.</p>
        <p className="footer-tech-note">
          Shopify Storefront API &amp; Online Store 2.0 Architecture
        </p>
      </div>
    </footer>
  );
}
