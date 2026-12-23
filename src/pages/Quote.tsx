import { useState } from "react";
import { Turnstile } from "../components/features/Turnstile";
import { HeroImage } from "../components/features/CareerPopup";
import { SEO, JsonLd } from "../components/common/SEO";

const SERVICES = [
  "Domestic freight",
  "International freight",
  "Parcel and express delivery",
  "Warehousing and fulfilment",
  "Supply chain management",
  "Last-mile delivery",
  "Customs and cross-border support",
];

type FormData = {
  name: string;
  email: string;
  phone: string;
  origin: string;
  destination: string;
  service: string;
  message: string;
  consent: boolean;
  honeypot: string;
  turnstileToken: string;
};

type Errors = Partial<Record<keyof FormData, string>>;

export default function Quote() {
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);

  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    origin: "",
    destination: "",
    service: "",
    message: "",
    consent: false,
    honeypot: "",
    turnstileToken: "",
  });

  const validate = (): boolean => {
    const next: Errors = {};
    if (!form.name.trim()) next.name = "Name is required.";
    if (!form.email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!form.phone.trim()) next.phone = "Phone number is required.";
    if (!form.origin.trim()) next.origin = "Origin is required.";
    if (!form.destination.trim()) next.destination = "Destination is required.";
    if (!form.service) next.service = "Please select a service.";
    if (!form.consent) next.consent = "You must consent to data processing.";
    if (!turnstileToken) next.turnstileToken = "Please complete the verification.";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (k: keyof FormData, v: string | boolean) => {
    setForm((prev) => ({ ...prev, [k]: v }));
    if (errors[k as keyof Errors]) setErrors((prev) => { const n = { ...prev }; delete n[k]; return n; });
  };

  const fieldError = (k: keyof FormData) => errors[k];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSending(true);
    setStatus("idle");
    setStatusMessage("");
    try {
      const endpoint = import.meta.env.VITE_QUOTE_ENDPOINT as string;
      const body = { ...form, honeypot: "", turnstileToken };
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setStatus("success");
        setStatusMessage("Quote request submitted successfully.");
        setForm({ name: "", email: "", phone: "", origin: "", destination: "", service: "", message: "", consent: false, honeypot: "", turnstileToken: "" });
        setTurnstileToken(null);
      } else {
        setStatus("error");
        setStatusMessage(data.error || "Submission failed. Please try again.");
      }
    } catch {
      setStatus("error");
      setStatusMessage("Submission failed. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="section container">
      <SEO title="Get a Quote" description="Request a quote from Safelink Logistics for freight, parcel, warehousing, and other logistics services." path="/quote" />
      <JsonLd />
      <div className="section hero-region">
        <HeroImage page="quote" alt="Safelink Logistics quote request" />
      </div>
      <div className="section-header">
        <h1>Get a Quote</h1>
        <p>Request a custom logistics quote for your shipment.</p>
      </div>
      {status === "success" && (
        <div className="success" role="status" aria-live="polite">{statusMessage}</div>
      )}
      {status === "error" && (
        <div className="error" role="alert" aria-live="assertive">{statusMessage}</div>
      )}
      <form onSubmit={handleSubmit} className="quote-form" noValidate>
        <div className="field">
          <label>Full name</label>
          <input value={form.name} onChange={(e) => handleChange("name", e.target.value)} required />
          {fieldError("name") && <span className="error">{fieldError("name")}</span>}
        </div>
        <div className="field">
          <label>Email</label>
          <input type="email" value={form.email} onChange={(e) => handleChange("email", e.target.value)} required />
          {fieldError("email") && <span className="error">{fieldError("email")}</span>}
        </div>
        <div className="field">
          <label>Phone</label>
          <input type="tel" value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} required />
          {fieldError("phone") && <span className="error">{fieldError("phone")}</span>}
        </div>
        <div className="field">
          <label>Origin</label>
          <input value={form.origin} onChange={(e) => handleChange("origin", e.target.value)} required />
          {fieldError("origin") && <span className="error">{fieldError("origin")}</span>}
        </div>
        <div className="field">
          <label>Destination</label>
          <input value={form.destination} onChange={(e) => handleChange("destination", e.target.value)} required />
          {fieldError("destination") && <span className="error">{fieldError("destination")}</span>}
        </div>
        <div className="field">
          <label>Service</label>
          <select value={form.service} onChange={(e) => handleChange("service", e.target.value)} required>
            <option value="">Select a service</option>
            {SERVICES.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {fieldError("service") && <span className="error">{fieldError("service")}</span>}
        </div>
        <div className="field">
          <label>Message</label>
          <textarea value={form.message} onChange={(e) => handleChange("message", e.target.value)} rows={4} />
        </div>
        <div className="field">
          <label>
            <input type="checkbox" checked={form.consent} onChange={(e) => handleChange("consent", e.target.checked)} required />
            I consent to the processing of my personal data for this quote request.
          </label>
          {fieldError("consent") && <span className="error">{fieldError("consent")}</span>}
        </div>
        <div className="field turnstile-field">
          <label>Verification</label>
          <Turnstile siteKey={import.meta.env.VITE_TURNSTILE_SITE_KEY as string} onVerify={setTurnstileToken} />
          {fieldError("turnstileToken") && <span className="error">{fieldError("turnstileToken")}</span>}
          <input type="text" name="honeypot" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: "-9999px" }} />
        </div>
        <button className="btn btn-primary btn-full" type="submit" disabled={isSending}>
          {isSending ? "Sending..." : "Request Quote"}
        </button>
      </form>
    </div>
  );
}
