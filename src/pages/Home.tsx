import { SEO, JsonLd } from "../components/common/SEO";
import { HeroImage } from "../components/features/CareerPopup";
import { Link } from "react-router-dom";
import ServiceIcon from "../components/common/ServiceIcons";
import usaImage from "../assets/USA.jpg";
import ukImage from "../assets/UK.jpg";
import europeImage from "../assets/EUROPE.jpg";

const SERVICES = [
  { name: "freight", title: "Domestic and international freight", desc: "Full truckload, LTL, and ocean freight across the USA, UK and Europe." },
  { name: "parcel", title: "Parcel and express delivery", desc: "Time-critical parcel and express courier services with real-time visibility." },
  { name: "warehouse", title: "Warehousing and fulfilment", desc: "Secure storage, inventory management, and order fulfilment near key markets." },
  { name: "supplychain", title: "Supply chain management", desc: "End-to-end supply chain planning and optimisation from supplier to customer." },
  { name: "lastmile", title: "Last-mile delivery", desc: "Reliable final-leg delivery to businesses and consumers in urban and rural areas." },
  { name: "customs", title: "Customs and cross-border support", desc: "Customs clearance, documentation, and duty management for international shipments." },
];

const STATS = [
  { num: "10,000+", label: "Shipments handled" },
  { num: "99%", label: "On-time deliveries" },
  { num: "3", label: "Regions served" },
];

const TESTIMONIALS = [
  { text: "Safelink moved our freight across three countries without a single delay. Professional, secure, and reliable.", author: "James R., Operations Manager" },
  { text: "The tracking visibility and customs support made our international expansion seamless.", author: "Maria L., Supply Chain Director" },
];

export default function Home() {
  return (
    <div>
      <SEO title="Home" description="Reliable logistics and supply chain services across the USA, UK and Europe. Freight, parcel, warehousing, and supply chain services you can trust." path="/" />
      <JsonLd />
      <div className="section hero-region">
        <div className="hero-banner" style={{ position: "relative", borderRadius: 20, overflow: "hidden", marginBottom: 48 }}>
          <HeroImage page="home" alt="Safelink Logistics warehouse and fleet" className="banner-img" />
          <div className="banner-overlay" />
          <div className="banner-content">
            <h1>Safe handling. Dependable links across your supply chain.</h1>
            <p>Safelink Logistics connects your business to the USA, United Kingdom and Europe with freight, parcel, warehousing, and supply chain services you can trust.</p>
            <div className="cta-group">
              <Link className="btn btn-secondary" to="/quote">Get a Quote</Link>
              <Link className="btn btn-outline" to="/track">Track a Shipment</Link>
            </div>
          </div>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Our Services</h2>
            <p>End-to-end logistics and supply chain solutions for businesses of all sizes.</p>
          </div>
          <div className="services-grid">
            {SERVICES.map((s) => (
              <div className="card" key={s.title}>
                <ServiceIcon name={s.name} />
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Coverage</h2>
            <p>Reliable logistics across the USA, United Kingdom and European countries.</p>
          </div>
          <div className="coverage-grid">
            <div className="card">
              <HeroImage src={usaImage} alt="USA coverage map" className="hero-section-image" />
              <h3>United States</h3>
              <p>Nationwide freight, parcel, and last-mile coverage.</p>
            </div>
            <div className="card">
              <HeroImage src={ukImage} alt="UK coverage map" className="hero-section-image" />
              <h3>United Kingdom</h3>
              <p>UK-wide warehousing, fulfilment and distribution.</p>
            </div>
            <div className="card">
              <HeroImage src={europeImage} alt="Europe coverage map" className="hero-section-image" />
              <h3>Europe</h3>
              <p>Cross-border freight and customs support across major markets.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>How it works</h2>
            <p>Simple, transparent steps from booking to delivery.</p>
          </div>
          <div className="how-works">
            <div className="step">
              <div className="step-num">1</div>
              <h3>Request a quote</h3>
              <p>Tell us your origin, destination, and service needs.</p>
            </div>
            <div className="step">
              <div className="step-num">2</div>
              <h3>We plan &amp; collect</h3>
              <p>We arrange pickup, documentation, and transport.</p>
            </div>
            <div className="step">
              <div className="step-num">3</div>
              <h3>We transport &amp; track</h3>
              <p>Your shipment moves with real-time visibility.</p>
            </div>
            <div className="step">
              <div className="step-num">4</div>
              <h3>We deliver</h3>
              <p>Safe, on-time delivery to your destination.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>Why Safelink</h2>
            <p>Built on security, reliability, visibility, and support.</p>
          </div>
          <div className="why-grid">
            <div className="card">
              <h3>Security</h3>
              <p>Vetted carriers, secure warehousing, and careful handling at every touchpoint.</p>
            </div>
            <div className="card">
              <h3>Reliability</h3>
              <p>Dependable schedules and 99% on-time delivery performance across all regions.</p>
            </div>
            <div className="card">
              <h3>Visibility</h3>
              <p>Track your shipment from pickup to final delivery with clear status updates.</p>
            </div>
            <div className="card">
              <h3>Support</h3>
              <p>Dedicated logistics experts ready to help with any question or issue.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section stats-strip">
        <div className="container">
          {STATS.map((s) => (
            <div className="stat-item" key={s.label}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
          <span className="sr-only">Verify all statistics before publishing</span>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="testimonials">
            <h2>What our customers say</h2>
            {TESTIMONIALS.map((t) => (
              <blockquote key={t.author}>
                “{t.text}”
                <br />
                <cite>{t.author}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-band">
        <div className="container">
          <h2>Ready to move your freight?</h2>
          <p>Get a custom quote in minutes. No obligation, no hidden fees.</p>
          <Link className="btn btn-secondary btn-full" to="/quote">Request a Quote</Link>
        </div>
      </section>

      <section className="section careers-teaser">
        <div className="container">
          <div>
            <h3>Join our team</h3>
            <p>We're hiring across operations, finance, customer support, and more.</p>
          </div>
          <Link className="btn btn-primary btn-full" to="/careers">View Careers</Link>
        </div>
      </section>
    </div>
  );
}
