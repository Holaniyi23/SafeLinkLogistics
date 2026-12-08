import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ROLES, COUNTRIES } from "../constants/roles";
export default function Apply() {
  const [params] = useSearchParams();
  const [role, setRole] = useState(params.get("role") || "");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("Sending...");
    const endpoint = import.meta.env.VITE_APPLY_ENDPOINT as string;
    const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ role, name, email }) });
    setStatus(res.ok ? "Submitted" : "Error");
  };
  return (
    <div className="section container">
      <h1>Apply</h1>
      <form onSubmit={submit}>
        <div className="field"><label>Position</label><select value={role} onChange={e=>setRole(e.target.value)}>{ROLES.map(r=><option key={r.id} value={r.id}>{r.title}</option>)}</select></div>
        <div className="field"><label>Full name</label><input value={name} onChange={e=>setName(e.target.value)} required /></div>
        <div className="field"><label>Email</label><input type="email" value={email} onChange={e=>setEmail(e.target.value)} required /></div>
        <div className="field"><label>Country</label><select>{COUNTRIES.map(c=><option key={c}>{c}</option>)}</select></div>
        <button className="btn btn-primary" type="submit">Submit</button>
        <p>{status}</p>
      </form>
    </div>
  );
}
