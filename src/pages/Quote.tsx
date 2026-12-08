import { useState } from "react";
export default function Quote() {
  const [status, setStatus] = useState("");
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("Sending...");
    const fd = new FormData(e.currentTarget);
    const endpoint = import.meta.env.VITE_QUOTE_ENDPOINT as string;
    const res = await fetch(endpoint, { method: "POST", body: JSON.stringify(Object.fromEntries(fd)), headers: { "Content-Type": "application/json" } });
    setStatus(res.ok ? "Submitted" : "Error");
  };
  return (
    <div className="section container">
      <h1>Get a Quote</h1>
      <form onSubmit={submit}>
        <div className="field"><label>Name</label><input name="name" required /></div>
        <div className="field"><label>Email</label><input name="email" type="email" required /></div>
        <div className="field"><label>Phone</label><input name="phone" /></div>
        <div className="field"><label>Origin</label><input name="origin" /></div>
        <div className="field"><label>Destination</label><input name="destination" /></div>
        <div className="field"><label>Service</label><input name="service" /></div>
        <div className="field"><label>Message</label><textarea name="message" /></div>
        <button className="btn btn-primary" type="submit">Submit</button>
        <p>{status}</p>
      </form>
    </div>
  );
}
