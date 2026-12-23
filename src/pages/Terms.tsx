import { SEO, JsonLd } from "../components/common/SEO";
import { HeroImage } from "../components/features/CareerPopup";
import { Link } from "react-router-dom";

export default function Terms() {
  return (
    <div className="section container">
      <SEO title="Terms of Service" description="Safelink Logistics terms of service." path="/terms" />
      <JsonLd />
      <div className="section hero-region">
        <HeroImage page="terms" alt="Safelink Logistics terms of service" />
      </div>
      <div className="section-header">
        <h1>Terms of Service</h1>
        <p>Terms governing your use of Safelink Logistics services.</p>
      </div>
      <div className="about-story">
        <p>By using Safelink Logistics services, you agree to these terms. We provide freight, parcel, warehousing, and supply chain services across the USA, United Kingdom and Europe.</p>
        <h3>Service commitments</h3>
        <p>We strive to deliver shipments on time and in good condition, subject to carrier availability and customs processing.</p>
        <h3>Liability</h3>
        <p>Safelink Logistics is not liable for delays caused by circumstances beyond our reasonable control.</p>
      </div>
      <section className="cta-band" style={{ marginTop: 48 }}>
        <h2>Ready to ship?</h2>
        <p>Get a quote for your next shipment.</p>
        <Link className="btn btn-primary" to="/quote">Request a Quote</Link>
      </section>
    </div>
  );
}
