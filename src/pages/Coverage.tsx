import { SEO, JsonLd } from "../components/common/SEO";
import { HeroImage } from "../components/features/CareerPopup";
import { Link } from "react-router-dom";

const REGIONS = [
  {
    title: "United States",
    desc: "Nationwide freight, parcel, warehousing, and last-mile delivery across all 50 states.",
    cities: ["New York", "Los Angeles", "Chicago", "Houston", "Atlanta"],
  },
  {
    title: "United Kingdom",
    desc: "UK-wide distribution, fulfilment and customs support with major hub coverage.",
    cities: ["London", "Manchester", "Birmingham", "Glasgow", "Bristol"],
  },
  {
    title: "Europe",
    desc: "Cross-border freight, customs clearance, and cross-border documentation across major European markets.",
    cities: ["Berlin", "Paris", "Madrid", "Rome", "Amsterdam"],
  },
];

export default function Coverage() {
  return (
    <div className="section container">
      <SEO title="Coverage" description="Safelink Logistics coverage across the USA, United Kingdom and European countries." path="/coverage" />
      <JsonLd />
      <div className="section hero-region">
        <HeroImage page="coverage" alt="Safelink Logistics global coverage map" />
      </div>
      <div className="section-header">
        <h1>Coverage</h1>
        <p>Reliable logistics across the USA, United Kingdom and European countries.</p>
      </div>
      <div className="coverage-grid">
        {REGIONS.map((r) => (
          <div className="card coverage-card" key={r.title}>
            <HeroImage page="coverage" alt={`${r.title} region`} className="hero-section-image" />
            <h3>{r.title}</h3>
            <p>{r.desc}</p>
            <p className="region-cities">{r.cities.join(", ")}</p>
          </div>
        ))}
      </div>
      <section className="cta-band" style={{ marginTop: 48 }}>
        <h2>Ship to any of our regions</h2>
        <p>Get a quote for your origin and destination.</p>
        <Link className="btn btn-primary" to="/quote">Request a Quote</Link>
      </section>
    </div>
  );
}
