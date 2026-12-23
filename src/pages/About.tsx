import { SEO, JsonLd } from "../components/common/SEO";
import { HeroImage } from "../components/features/CareerPopup";
import { Link } from "react-router-dom";

const VALUES = [
  { title: "Security", body: "Vetted carriers, secure warehousing, and careful handling at every touchpoint." },
  { title: "Reliability", body: "Dependable schedules and on-time delivery across every region we serve." },
  { title: "Visibility", body: "Clear status updates from pickup to final delivery." },
  { title: "Support", body: "Dedicated logistics experts ready to help with any question." },
];

const OPERATE = [
  { title: "USA", body: "Nationwide freight, parcel, warehousing and last-mile delivery." },
  { title: "United Kingdom", body: "UK-wide distribution, fulfilment and customs support." },
  { title: "Europe", body: "Cross-border freight and cross-border documentation across major markets." },
];

export default function About() {
  return (
    <div className="section container">
      <SEO title="About Safelink Logistics" description="Learn about Safelink Logistics, our mission, values, and how we operate across the USA, UK and Europe." path="/about" />
      <JsonLd />
      <div className="section hero-region">
        <HeroImage page="about" alt="Safelink Logistics team and operations" />
      </div>
      <div className="section-header">
        <h1>About Safelink Logistics</h1>
        <p>Connecting businesses across the USA, United Kingdom and Europe with safe, reliable logistics.</p>
      </div>
      <div className="about-story">
        <p>Safelink Logistics was founded on the belief that supply chains should be safe, dependable, and transparent. We move freight, parcels, and goods across the USA, United Kingdom and Europe with a focus on security, visibility, and personalised support.</p>
        <h3>Our mission</h3>
        <p><strong>Deliver dependable supply chain solutions</strong> that businesses can trust, from origin to final mile.</p>
      </div>
      <h2>Our values</h2>
      <div className="value-grid">
        {VALUES.map((v) => (
          <div className="value-card" key={v.title}>
            <h3>{v.title}</h3>
            <p>{v.body}</p>
          </div>
        ))}
      </div>
      <h2>How we operate across regions</h2>
      <div className="operate-grid">
        {OPERATE.map((r) => (
          <div className="operate-card" key={r.title}>
            <h3>{r.title}</h3>
            <p>{r.body}</p>
          </div>
        ))}
      </div>
      <section className="cta-band" style={{ marginTop: 48 }}>
        <h2>Join our growing team</h2>
        <p>We&rsquo;re hiring across the USA, UK and Europe.</p>
        <Link className="btn btn-primary" to="/careers">View Careers</Link>
      </section>
    </div>
  );
}
