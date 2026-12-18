import { SEO, JsonLd } from "../components/common/SEO";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ROLES } from "../constants/roles";

export default function Careers() {
  const [q, setQ] = useState("");
  const filtered = ROLES.filter((r) => r.title.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="section container">
      <SEO title="Careers" description="Join Safelink Logistics. View open positions across the USA, UK and Europe." path="/careers" />
      <JsonLd />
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
              <Link className="btn btn-primary btn-full" to={`/apply?role=${r.id}`}>
                Apply for {r.title}
              </Link>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}
