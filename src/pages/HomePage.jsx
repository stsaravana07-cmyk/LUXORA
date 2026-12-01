import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { fetchProducts } from '../services/catalogService';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import './HomePage.css';

const MATERIALS = [
  {
    id: 'wool',
    code: '01',
    title: 'Biella Virgin Wool',
    origin: 'Piedmont, Italy',
    description:
      'Woven by fourth-generation Italian mills from high-twist superfine merino yarns. Naturally breathable, crease-resistant, and structured for architectural drape.',
  },
  {
    id: 'silk',
    code: '02',
    title: '22-Momme Mulberry Silk',
    origin: 'Como, Italy',
    description:
      'Heavyweight crêpe de chine with a subdued matte lustre. Cut on the bias for fluid movement and finished with concealed mother-of-pearl closures.',
  },
  {
    id: 'cashmere',
    code: '03',
    title: 'Grade-A Cashmere',
    origin: 'Inner Mongolia',
    description:
      'Long-staple combed underfleece knitted in a dense fisherman rib. Engineered to resist pilling while delivering weightless warmth.',
  },
];

export default function HomePage() {
  const { setStoreMode } = useStore();
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeMaterial, setActiveMaterial] = useState('wool');

  useEffect(() => {
    let active = true;
    fetchProducts({ sort: 'popular' })
      .then(({ products, mode }) => {
        if (!active) return;
        setStoreMode(mode);
        setFeatured(products.slice(0, 4));
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [setStoreMode]);

  const currentMaterial =
    MATERIALS.find((m) => m.id === activeMaterial) || MATERIALS[0];

  return (
    <div className="home-page">
      {/* Cinematic Editorial Hero */}
      <section className="hero-section">
        <div className="hero-media">
          <img
            src="/images/hero-editorial.jpg"
            alt="LUXORA Autumn-Winter architectural tailoring campaign"
          />
          <div className="hero-scrim" />
        </div>

        <div className="container hero-layout">
          <div className="hero-content">
            <div className="hero-eyebrow-row">
              <span className="hero-gold-rule" aria-hidden="true" />
              <span className="hero-eyebrow">Atelier Capsule — Edition 04</span>
            </div>
            <h1 className="hero-title">
              Quiet <em>Architecture</em>
              <br />
              in Natural Fibers
            </h1>
            <p className="hero-subtitle">
              Tailored silhouettes in Italian virgin wool, Grade-A cashmere, and
              mulberry silk. Designed in Dubai for effortless permanence.
            </p>
            <div className="hero-actions">
              <Link to="/shop" className="btn btn-ivory">
                Explore Collection <ArrowRight size={15} />
              </Link>
              <Link to="/collections/women" className="hero-text-link">
                Women&apos;s Edit
              </Link>
              <Link to="/collections/men" className="hero-text-link">
                Men&apos;s Edit
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Atelier Marquee Ribbon */}
      <div className="atelier-marquee" aria-hidden="true">
        <div className="marquee-track">
          <span>Biella Virgin Wool</span>
          <span className="marquee-dot">✦</span>
          <span>22-Momme Mulberry Silk</span>
          <span className="marquee-dot">✦</span>
          <span>Grade-A Cashmere</span>
          <span className="marquee-dot">✦</span>
          <span>Full-Grain Italian Calfskin</span>
          <span className="marquee-dot">✦</span>
          <span>Dubai Design District</span>
          <span className="marquee-dot">✦</span>
          <span>Biella Virgin Wool</span>
          <span className="marquee-dot">✦</span>
          <span>22-Momme Mulberry Silk</span>
          <span className="marquee-dot">✦</span>
          <span>Grade-A Cashmere</span>
          <span className="marquee-dot">✦</span>
          <span>Full-Grain Italian Calfskin</span>
          <span className="marquee-dot">✦</span>
          <span>Dubai Design District</span>
        </div>
      </div>

      {/* Editorial Dual Lookbook */}
      <section className="page-section lookbook-section">
        <div className="container">
          <div className="lookbook-intro">
            <span className="eyebrow">Seasonal Lookbook</span>
            <h2 className="section-heading">
              Two Perspectives on <em>Modern</em> Restraint
            </h2>
          </div>

          <div className="dual-collections">
            <Link to="/collections/women" className="collection-tile">
              <div className="collection-tile-img">
                <img
                  src="/images/women-collection.jpg"
                  alt="LUXORA Women's Collection"
                  loading="lazy"
                />
              </div>
              <div className="collection-tile-frame" aria-hidden="true" />
              <div className="collection-tile-overlay">
                <span className="eyebrow">01 / Womenswear</span>
                <h3 className="tile-heading">
                  Fluid <em>Tailoring</em>
                </h3>
                <p className="tile-sub">
                  Draped mulberry silk, double-faced wool coats &amp; wide-leg trousers.
                </p>
                <span className="tile-cta">
                  Discover Women <ArrowRight size={14} />
                </span>
              </div>
            </Link>

            <Link to="/collections/men" className="collection-tile collection-tile-offset">
              <div className="collection-tile-img">
                <img
                  src="/images/men-collection.jpg"
                  alt="LUXORA Men's Collection"
                  loading="lazy"
                />
              </div>
              <div className="collection-tile-frame" aria-hidden="true" />
              <div className="collection-tile-overlay">
                <span className="eyebrow">02 / Menswear</span>
                <h3 className="tile-heading">
                  Structured <em>Form</em>
                </h3>
                <p className="tile-sub">
                  Obsidian cashmere overcoats, pleated suiting &amp; tailored blazers.
                </p>
                <span className="tile-cta">
                  Discover Men <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Curated Capsule */}
      <section className="page-section featured-section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <div className="eyebrow-with-rule">
                <span className="gold-rule" aria-hidden="true" />
                <span className="eyebrow">Curated Selection</span>
              </div>
              <h2 className="section-heading">
                Signature <em>Pieces</em>
              </h2>
            </div>
            <Link to="/shop" className="btn btn-secondary">
              View All Pieces
            </Link>
          </div>

          {loading ? (
            <div className="product-grid">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className="skeleton-card">
                  <div className="skeleton-box" style={{ aspectRatio: '3 / 4' }} />
                  <div className="skeleton-box" style={{ height: '14px', width: '40%' }} />
                  <div className="skeleton-box" style={{ height: '18px', width: '80%' }} />
                </div>
              ))}
            </div>
          ) : (
            <div className="product-grid">
              {featured.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Special Offers Banner */}
      <section className="privilege-banner" aria-label="Special Offer">
        <div className="container privilege-inner">
          <div className="privilege-copy">
            <span className="privilege-tag">Private Privilege</span>
            <h2 className="privilege-title">
              Complimentary Monogramming &amp; Same-Day Dubai Courier
            </h2>
            <p className="privilege-desc">
              Enjoy bespoke leather embossing and priority white-glove delivery on
              all orders above AED 2,500.
            </p>
          </div>
          <Link to="/shop" className="btn btn-primary">
            Shop Privilege Edit <ArrowRight size={14} />
          </Link>
        </div>
      </section>

      {/* Accessories & Premium Watches */}
      <section className="page-section accessories-spotlight">
        <div className="container">
          <div className="section-header-row">
            <div>
              <div className="eyebrow-with-rule">
                <span className="gold-rule" aria-hidden="true" />
                <span className="eyebrow">Horology &amp; Leather Goods</span>
              </div>
              <h2 className="section-heading">
                Watches &amp; <em>Accessories</em>
              </h2>
            </div>
            <Link to="/collections/accessories" className="btn btn-secondary">
              Explore Timepieces
            </Link>
          </div>

          <div className="accessories-grid">
            <Link to="/product/obsidian-champagne-automatic-watch" className="accessory-feature-card">
              <div className="accessory-feature-img">
                <img
                  src="/images/product-watch.jpg"
                  alt="Obsidian and Champagne Gold Automatic Watch"
                  loading="lazy"
                />
              </div>
              <div className="accessory-feature-body">
                <span className="eyebrow">Swiss Horology · 39mm</span>
                <h3>Obsidian &amp; Champagne Gold Automatic</h3>
                <p>Brushed 18k champagne-gold PVD case with sapphire crystal and NFC passport.</p>
                <span className="tile-cta">
                  Discover Timepiece <ArrowRight size={14} />
                </span>
              </div>
            </Link>

            <Link to="/product/architectural-calfskin-tote" className="accessory-feature-card">
              <div className="accessory-feature-img">
                <img
                  src="/images/product-bag.jpg"
                  alt="Architectural Calfskin Tote Bag"
                  loading="lazy"
                />
              </div>
              <div className="accessory-feature-body">
                <span className="eyebrow">Italian Leathercraft</span>
                <h3>Architectural Calfskin Tote</h3>
                <p>Full-grain vegetable-tanned calfskin with suede lining and debossed seal.</p>
                <span className="tile-cta">
                  Discover Leather Goods <ArrowRight size={14} />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Grand Dark Obsidian Atelier Chapter */}
      <section className="obsidian-atelier-section">
        <div className="container obsidian-grid">
          <div className="obsidian-media-wrap">
            <div className="obsidian-media">
              <img
                src="/images/about-atelier.jpg"
                alt="LUXORA textile and tailoring atelier"
                loading="lazy"
              />
            </div>
            <span className="obsidian-caption">
              Atelier Worktable — Dubai Design District, Bldg 7
            </span>
          </div>

          <div className="obsidian-content">
            <span className="obsidian-eyebrow">The Maison &amp; Provenance</span>
            <h2 className="obsidian-heading">
              Crafted with <em>Intention</em>, Built for Longevity
            </h2>
            <p className="obsidian-lead">
              Every LUXORA garment begins with unbleached natural yarns and
              architectural pattern-making, produced in limited runs with
              European heritage mills.
            </p>

            {/* Interactive Material Selector */}
            <div className="material-tabs" role="tablist" aria-label="Material provenance">
              {MATERIALS.map((mat) => (
                <button
                  key={mat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeMaterial === mat.id}
                  className={`material-tab ${activeMaterial === mat.id ? 'is-active' : ''}`}
                  onClick={() => setActiveMaterial(mat.id)}
                >
                  <span className="mat-code">{mat.code}</span>
                  <span>{mat.title}</span>
                </button>
              ))}
            </div>

            <div className="material-panel" role="tabpanel">
              <span className="material-origin">Origin: {currentMaterial.origin}</span>
              <p className="material-desc">{currentMaterial.description}</p>
            </div>

            <Link to="/about" className="btn btn-ivory">
              Explore Our Atelier <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* House Pillars */}
      <section className="pillars-section">
        <div className="container pillars-grid">
          <div className="pillar-item">
            <span className="eyebrow">01 / Provenance</span>
            <h3>European Heritage Mills</h3>
            <p>Traceable virgin wool, Grade-A cashmere, and 22-momme mulberry silk.</p>
          </div>
          <div className="pillar-item">
            <span className="eyebrow">02 / Concierge</span>
            <h3>Complimentary UAE Delivery</h3>
            <p>Same-day courier in Dubai and express international dispatch.</p>
          </div>
          <div className="pillar-item">
            <span className="eyebrow">03 / Commerce</span>
            <h3>Shopify Hosted Checkout</h3>
            <p>Encrypted multi-currency checkout powered by Shopify Storefront API.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
