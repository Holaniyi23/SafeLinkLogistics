import { useState, useEffect, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { ROLES, COUNTRIES } from "../constants/roles";
import { Turnstile } from "../components/features/Turnstile";
import { SEO, JsonLd } from "../components/common/SEO";
import { HeroImage } from "../components/features/CareerPopup";

type FormData = {
  role: string;
  fullName: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  workType: string;
  experience: string;
  link: string;
  message: string;
  consent: boolean;
  honeypot: string;
  turnstileToken: string;
  resumeFile: string;
};

type FileInfo = {
  name: string;
  size: number;
  type: string;
  base64: string | null;
};

type Errors = Partial<Record<keyof FormData, string>>;

const WORK_TYPES = ["full-time", "part-time", "contract"];
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export default function Apply() {
  const [params] = useSearchParams();
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [resumeFile, setResumeFile] = useState<FileInfo | null>(null);
  const [resumeError, setResumeError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  const [form, setForm] = useState<FormData>({
    role: params.get("role") || "",
    fullName: "",
    email: "",
    phone: "",
    country: "",
    city: "",
    workType: "",
    experience: "",
    link: "",
    message: "",
    consent: false,
    honeypot: "",
    turnstileToken: "",
    resumeFile: "",
  });

  useEffect(() => {
    setErrors({});
  }, []);

  const validate = (): boolean => {
    const next: Errors = {};
    if (!form.role) next.role = "Please select a position.";
    if (!form.fullName.trim()) next.fullName = "Full name is required.";
    if (!form.email.trim()) next.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "Enter a valid email address.";
    if (!form.phone.trim()) next.phone = "Phone number is required.";
    if (!form.country) next.country = "Please select a country.";
    if (!form.city.trim()) next.city = "City is required.";
    if (!form.workType) next.workType = "Please select work type availability.";
    if (!form.experience.trim()) next.experience = "Years of experience is required.";
    if (!form.consent) next.consent = "You must consent to data processing.";
    if (!turnstileToken) next.turnstileToken = "Please complete the verification.";
    if (!resumeFile) next.resumeFile = "Resume upload is required.";
    if (resumeError) next.resumeFile = resumeError;
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleChange = (k: keyof FormData, v: string | boolean) => {
    setForm((prev) => ({ ...prev, [k]: v }));
    if (errors[k as keyof Errors]) {
      setErrors((prev) => { const n = { ...prev }; delete n[k]; return n; });
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setResumeError("");
    if (!file) { setResumeFile(null); return; }
    if (!ALLOWED_TYPES.includes(file.type)) {
      setResumeError("Only PDF, DOC, and DOCX files are allowed.");
      setResumeFile(null);
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setResumeError("File must be 5 MB or smaller.");
      setResumeFile(null);
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setResumeFile({ name: file.name, size: file.size, type: file.type, base64: reader.result as string });
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setIsSending(true);
    setStatus("idle");
    setStatusMessage("");
    try {
      const endpoint = import.meta.env.VITE_APPLY_ENDPOINT as string;
      const body = {
        ...form,
        honeypot: "",
        resumeBase64: resumeFile?.base64 || "",
        resumeName: resumeFile?.name || "",
        resumeMime: resumeFile?.type || "",
        turnstileToken,
      };
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        setStatus("success");
        setStatusMessage("Application submitted successfully.");
        formRef.current!.reset();
        setForm({ ...form, fullName: "", email: "", phone: "", country: "", city: "", workType: "", experience: "", link: "", message: "", consent: false, honeypot: "" });
        setResumeFile(null);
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

  const fieldError = (k: keyof FormData) => errors[k];

  return (
    <div className="section container">
      <SEO title="Apply" description="Apply for a position at Safelink Logistics." path="/apply" />
      <JsonLd />
      <div className="section hero-region">
        <HeroImage page="apply" alt="Safelink Logistics application center" />
      </div>
      <h1>Apply for a Position</h1>
      {status === "success" && (
        <div className="success" role="status" aria-live="polite">{statusMessage}</div>
      )}
      {status === "error" && (
        <div className="error" role="alert" aria-live="assertive">{statusMessage}</div>
      )}
      <form ref={formRef} onSubmit={handleSubmit} className="apply-form" noValidate>
        <div className="field">
          <label>Position applying for</label>
          <select value={form.role} onChange={(e) => handleChange("role", e.target.value)} required>
            <option value="">Select a position</option>
            {ROLES.map((r) => (
              <option key={r.id} value={r.id}>{r.title}</option>
            ))}
          </select>
          {fieldError("role") && <span className="error">{fieldError("role")}</span>}
        </div>
        <div className="field">
          <label>Full name</label>
          <input value={form.fullName} onChange={(e) => handleChange("fullName", e.target.value)} required />
          {fieldError("fullName") && <span className="error">{fieldError("fullName")}</span>}
        </div>
        <div className="field">
          <label>Email</label>
          <input type="email" value={form.email} onChange={(e) => handleChange("email", e.target.value)} required />
          {fieldError("email") && <span className="error">{fieldError("email")}</span>}
        </div>
        <div className="field">
          <label>Phone number</label>
          <input type="tel" value={form.phone} onChange={(e) => handleChange("phone", e.target.value)} required />
          {fieldError("phone") && <span className="error">{fieldError("phone")}</span>}
        </div>
        <div className="field">
          <label>Country</label>
          <select value={form.country} onChange={(e) => handleChange("country", e.target.value)} required>
            <option value="">Select a country</option>
            {COUNTRIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
          {fieldError("country") && <span className="error">{fieldError("country")}</span>}
        </div>
        <div className="field">
          <label>City</label>
          <input value={form.city} onChange={(e) => handleChange("city", e.target.value)} required />
          {fieldError("city") && <span className="error">{fieldError("city")}</span>}
        </div>
        <div className="field">
          <label>Work type availability</label>
          <select value={form.workType} onChange={(e) => handleChange("workType", e.target.value)} required>
            <option value="">Select work type</option>
            {WORK_TYPES.map((w) => (
              <option key={w} value={w}>{w.charAt(0).toUpperCase() + w.slice(1)}</option>
            ))}
          </select>
          {fieldError("workType") && <span className="error">{fieldError("workType")}</span>}
        </div>
        <div className="field">
          <label>Years of experience</label>
          <input type="number" min="0" value={form.experience} onChange={(e) => handleChange("experience", e.target.value)} required />
          {fieldError("experience") && <span className="error">{fieldError("experience")}</span>}
        </div>
        <div className="field">
          <label>LinkedIn or portfolio URL (optional)</label>
          <input type="url" value={form.link} onChange={(e) => handleChange("link", e.target.value)} />
        </div>
        <div className="field">
          <label>Short cover message</label>
          <textarea value={form.message} onChange={(e) => handleChange("message", e.target.value)} rows={4} />
        </div>
        <div className="field">
          <label>Resume upload (PDF, DOC, DOCX; max 5 MB)</label>
          <input type="file" accept=".pdf,.doc,.docx" onChange={handleFileChange} required />
          {resumeFile && <span className="success">Selected: {resumeFile.name}</span>}
          {resumeError && <span className="error">{resumeError}</span>}
          <span className="file-hint">PDF, DOC, or DOCX. Maximum 5 MB.</span>
        </div>
        <div className="field">
          <label>
            <input type="checkbox" checked={form.consent} onChange={(e) => handleChange("consent", e.target.checked)} required />
            I consent to the processing of my personal data for recruitment purposes.
          </label>
          {fieldError("consent") && <span className="error">{fieldError("consent")}</span>}
        </div>
        <div className="field turnstile-field">
          <label>Verification</label>
          <Turnstile siteKey={import.meta.env.VITE_TURNSTILE_SITE_KEY as string} onVerify={setTurnstileToken} />
          {fieldError("turnstileToken") && <span className="error">{fieldError("turnstileToken")}</span>}
          <input type="text" name="honeypot" tabIndex={-1} autoComplete="off" style={{ position: "absolute", left: "-9999px" }} />
        </div>
        <button className="btn btn-primary" type="submit" disabled={isSending}>
          {isSending ? "Sending..." : "Submit Application"}
        </button>
      </form>
    </div>
  );
}
