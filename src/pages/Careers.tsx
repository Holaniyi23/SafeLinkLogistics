import { SEO, JsonLd } from "../components/common/SEO";
import { HeroImage } from "../components/features/CareerPopup";
import { Link } from "react-router-dom";
import { useState } from "react";
import { ROLES } from "../constants/roles";

export default function Careers() {
  const [q, setQ] = useState("");
  const filtered = ROLES.filter((r) => r.title.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="section container">
      <SEO title="Careers" description="Join Safelink Logistics. View open positions across the USA, UK and Europe." path="/careers" />
      <JsonLd />
      <div className="section hero-region">
        <HeroImage page="careers" alt="Safelink Logistics team members" />
      </div>
      <div className="section-header">
        <h1>Careers</h1>
        <p>We're hiring across operations, finance, customer support, and more. Join our team.</p>
      </div>
      <div className="search-box">
        <input
          type="text"
          placeholder="Search roles by title or department"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      {filtered.length === 0 ? (
        <p>No roles match your search.</p>
      ) : (
        <div className="role-list">
          {filtered.map((r) => (
            <details className="card" key={r.id}>
              <summary>{r.title}</summary>
              <p><strong>Department:</strong> {r.department}</p>
              <p><strong>Location:</strong> {r.location}</p>
              <p>{r.summary}</p>
              <ul>
                {r.duties.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              <div style={{ marginTop: 12 }}>
                <Link className="btn btn-primary btn-full" to={`/apply?role=${r.id}`}>
                  Apply for {r.title}
                </Link>
              </div>
            </details>
          ))}
        </div>
      )}
      <section className="cta-band" style={{ marginTop: 48 }}>
        <h2>Ready to apply?</h2>
        <p>Submit your application directly.</p>
        <button className="btn btn-primary btn-full">Open Application Form</button>
      </section>
    </div>
  );
}
