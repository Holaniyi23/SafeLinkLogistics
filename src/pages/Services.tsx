import { SEO, JsonLd } from "../components/common/SEO";
import { HeroImage } from "../components/features/CareerPopup";
import { Link } from "react-router-dom";

const SERVICES = [
  {
    title: "Domestic and international freight",
    desc: "Full truckload, LTL, and ocean freight services across the USA, UK and Europe.",
    benefits: ["Full truckload and LTL options", "Ocean and air freight", "USA, UK and Europe coverage"],
  },
  {
    title: "Parcel and express delivery",
    desc: "Time-critical parcel and express courier services with real-time visibility.",
    benefits: ["Same-day and next-day options", "Real-time tracking", "Proof of delivery"],
  },
  {
    title: "Warehousing and fulfilment",
    desc: "Secure storage, inventory management, and order fulfilment near key markets.",
    benefits: ["Secure, monitored facilities", "Inventory management", "Pick, pack and ship"],
  },
  {
    title: "Supply chain management",
    desc: "End-to-end supply chain planning and optimisation from supplier to customer.",
    benefits: ["Network design", "Inventory optimisation", "Vendor management"],
  },
  {
    title: "Last-mile delivery",
    desc: "Reliable final-leg delivery to businesses and consumers in urban and rural areas.",
    benefits: ["Urban and rural coverage", "Delivery notifications", "Flexible scheduling"],
  },
  {
    title: "Customs and cross-border support",
    desc: "Customs clearance, documentation, and duty management for international shipments.",
    benefits: ["Customs brokerage", "Documentation handling", "Duty and tax management"],
  },
  {
    title: "Shipment tracking",
    desc: "Real-time visibility into every shipment from pickup to final delivery.",
    benefits: ["Online tracking portal", "Status notifications", "Exception alerts"],
  },
];

export default function Services() {
  return (
    <div className="section container">
      <SEO title="Services" description="Safelink Logistics services: domestic and international freight, parcel and express delivery, warehousing and fulfilment, supply chain management, last-mile delivery, customs and cross-border support." path="/services" />
      <JsonLd />
      <div className="section hero-region">
        <HeroImage alt="Safelink Logistics fleet in motion" />
      </div>
      <div className="section-header">
        <h1>Our Services</h1>
        <p>End-to-end logistics and supply chain solutions for businesses of all sizes.</p>
      </div>
      <div className="service-grid">
        {SERVICES.map((s) => (
          <div className="card service-card" key={s.title}>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            <ul className="benefits">
              {s.benefits.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <section className="cta-band" style={{ marginTop: 48 }}>
        <h2>Need a custom logistics solution?</h2>
        <p>Get a quote tailored to your business needs.</p>
        <Link className="btn btn-primary" to="/quote">Request a Quote</Link>
      </section>
    </div>
  );
}
