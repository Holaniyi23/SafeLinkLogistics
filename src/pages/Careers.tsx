import { useState } from "react";
import { ROLES } from "../constants/roles";
import { Link } from "react-router-dom";
export default function Careers() {
  const [q, setQ] = useState("");
  const filtered = ROLES.filter(r => r.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="section container">
      <h1>Careers</h1>
      <input placeholder="Search roles" value={q} onChange={e=>setQ(e.target.value)} />
      <div style={{marginTop:16}}>
        {filtered.map(r=>(
          <details key={r.id} className="card" style={{marginBottom:12}}>
            <summary><strong>{r.title}</strong> - {r.department}</summary>
            <p>{r.summary}</p>
            <ul>{r.duties.map(d=><li key={d}>{d}</li>)}</ul>
            <p>{r.location}</p>
            <Link className="btn btn-primary" to={`/apply?role=${r.id}`}>Apply</Link>
          </details>
        ))}
      </div>
    </div>
  );
}
