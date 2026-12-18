import { SEO, JsonLd } from "../components/common/SEO";

export default function Privacy() {
  return (
    <div className="section container">
      <SEO title="Privacy Policy" description="Safelink Logistics privacy policy." path="/privacy" />
      <JsonLd />
      <h1>Privacy Policy</h1>
      <p>We collect form data for service delivery.</p>
    </div>
  );
}
