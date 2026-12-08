import { Link } from "react-router-dom";
export default function Home() {
  return (
    <div>
      <section className="section container">
        <h1>Reliable logistics across the USA, UK and Europe</h1>
        <p>Safelink Logistics connects your supply chain with safe handling and dependable links from origin to destination.</p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link className="btn btn-primary" to="/quote">Get a Quote</Link>
          <Link className="btn btn-secondary" to="/track">Track a Shipment</Link>
        </div>
      </section>
      <section className="section container">
        <h2>Services</h2>
        <div className="grid grid-3">
          {["Domestic and international freight","Parcel and express delivery","Warehousing and fulfilment","Supply chain management","Last-mile delivery","Customs and cross-border support"].map(s=>(<div className="card" key={s}><h3>{s}</h3><p>Dependable service tailored to your needs.</p></div>))}
        </div>
      </section>
      <section className="section container">
        <h2>Coverage</h2>
        <p>USA, United Kingdom and European countries.</p>
      </section>
      <section className="section container">
        <h2>How it works</h2>
        <ol><li>Request a quote</li><li>We plan and collect</li><li>We transport and track</li><li>We deliver</li></ol>
      </section>
      <section className="section container">
        <h2>Why Safelink</h2>
        <ul><li>Security</li><li>Reliability</li><li>Visibility</li><li>Support</li></ul>
      </section>
      <section className="section container">
        <h2>Stats</h2>
        <p>TODO: verify figures. 10,000+ shipments, 99% on-time, 3 regions.</p>
      </section>
      <section className="section container">
        <h2>Testimonials</h2>
        <p>Placeholder testimonials.</p>
      </section>
      <section className="section container">
        <h2>Join our team</h2>
        <Link className="btn btn-primary" to="/careers">View Careers</Link>
      </section>
    </div>
  );
}
