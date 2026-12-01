import { Link } from 'react-router-dom';
import './AboutPage.css';

export default function AboutPage() {
  return (
    <div className="about-page">
      <section className="page-header">
        <div className="container page-header-inner">
          <span className="eyebrow">The House of LUXORA</span>
          <h1 className="section-heading">
            Quiet Restraint, Architectural Tailoring
          </h1>
          <p className="page-subtitle">
            Founded in Dubai Design District, LUXORA creates seasonless garments
            grounded in tactile natural fibers and disciplined proportion.
          </p>
        </div>
      </section>

      <section className="page-section">
        <div className="container about-feature">
          <div className="about-feature-img">
            <img
              src="/images/about-atelier.jpg"
              alt="LUXORA Dubai Design District atelier worktable"
            />
          </div>

          <div className="about-narrative">
            <div className="about-col">
              <span className="eyebrow">01 / Philosophy</span>
              <h2>Form Without Excess</h2>
              <p>
                We reject the pace of disposable fashion. Each LUXORA silhouette
                is developed over months in our Dubai studio, refining shoulder
                pitch, lapel roll, and hem drape until every seam serves a
                structural purpose.
              </p>
            </div>

            <div className="about-col" id="sustainability">
              <span className="eyebrow">02 / Material Traceability</span>
              <h2>Biella, Como &amp; Inner Mongolia</h2>
              <p>
                Our suiting wools are woven by fourth-generation mills in Biella,
                our 22-momme mulberry silk is finished in Como, and our Grade-A
                cashmere is sourced from certified herder cooperatives.
              </p>
            </div>

            <div className="about-col">
              <span className="eyebrow">03 / Commerce Architecture</span>
              <h2>Headless Shopify Engineering</h2>
              <p>
                Beyond physical craft, LUXORA is engineered on Shopify&apos;s
                Storefront API and Online Store 2.0 Liquid standards—delivering
                sub-second editorial browsing paired with Shopify&apos;s secure
                global checkout.
              </p>
            </div>
          </div>

          <div className="about-cta-band">
            <div>
              <span className="eyebrow">Private Appointments</span>
              <h3>Visit the Dubai Design District Salon</h3>
            </div>
            <Link to="/contact" className="btn btn-primary">
              Book Concierge Consultation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
