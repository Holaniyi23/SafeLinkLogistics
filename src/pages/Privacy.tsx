import { SEO, JsonLd } from "../components/common/SEO";
import { HeroImage } from "../components/features/CareerPopup";
import { Link } from "react-router-dom";

export default function Privacy() {
  return (
    <div className="section container">
      <SEO title="Privacy Policy" description="Safelink Logistics privacy policy." path="/privacy" />
      <JsonLd />
      <div className="section hero-region">
        <HeroImage page="privacy" alt="Safelink Logistics privacy commitment" />
      </div>
      <div className="section-header">
        <h1>Privacy Policy</h1>
        <p>How Safelink Logistics collects, uses, and protects your personal data.</p>
      </div>
      <div className="about-story">
        <p>We collect information you submit through our quote and application forms, including name, email, phone, location, resume, and cover message. This data is used solely to process your requests and is stored securely.</p>
        <h3>Your rights</h3>
        <p>You may request access to, correction of, or deletion of your personal data at any time by contacting us.</p>
        <h3>Data sharing</h3>
        <p>We do not sell your personal data to third parties.</p>
      </div>
      <section className="cta-band" style={{ marginTop: 48 }}>
        <h2>Have a privacy question?</h2>
        <p>Contact us through our quote form.</p>
        <Link className="btn btn-primary" to="/quote">Contact Us</Link>
      </section>
    </div>
  );
}
