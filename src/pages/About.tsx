import { SEO, JsonLd } from "../components/common/SEO";

export default function About() {
  return (
    <div className="section container">
      <SEO title="About Safelink Logistics" description="Learn about Safelink Logistics, our mission, values, and how we operate across the USA, UK and Europe." path="/about" />
      <JsonLd />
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
        <div className="value-card">
          <h3>Security</h3>
          <p>Vetted carriers, secure warehousing, and careful handling at every touchpoint.</p>
        </div>
        <div className="value-card">
          <h3>Reliability</h3>
          <p>Dependable schedules and on-time delivery across every region we serve.</p>
        </div>
        <div className="value-card">
          <h3>Visibility</h3>
          <p>Clear status updates from pickup to final delivery.</p>
        </div>
        <div className="value-card">
          <h3>Support</h3>
          <p>Dedicated logistics experts ready to help with any question.</p>
        </div>
      </div>
      <h2>How we operate across regions</h2>
      <div className="operate-grid">
        <div className="operate-card">
          <h3>USA</h3>
          <p>Nationwide freight, parcel, warehousing and last-mile delivery.</p>
        </div>
        <div className="operate-card">
          <h3>United Kingdom</h3>
          <p>UK-wide distribution, fulfilment and customs support.</p>
        </div>
        <div className="operate-card">
          <h3>Europe</h3>
          <p>Cross-border freight and cross-border documentation across major markets.</p>
        </div>
      </div>
    </div>
  );
}
