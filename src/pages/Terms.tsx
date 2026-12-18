import { SEO, JsonLd } from "../components/common/SEO";

export default function Terms() {
  return (
    <div className="section container">
      <SEO title="Terms of Service" description="Safelink Logistics terms of service." path="/terms" />
      <JsonLd />
      <h1>Terms</h1>
      <p>Terms of service.</p>
    </div>
  );
}
