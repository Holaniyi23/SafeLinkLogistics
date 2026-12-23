import { useState } from "react";
import { Link } from "react-router-dom";
import homeBanner from "../../assets/homePage.jpg";
import coverageBanner from "../../assets/homepage2.jpg";
import trackBanner from "../../assets/track.jpg";

const HERO_IMAGES: Record<string, string> = {
  home: homeBanner,
  about: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=80",
  services: "https://images.unsplash.com/photo-1504307651254-35680f356bae?w=1200&q=80",
  coverage: coverageBanner,
  track: trackBanner,
  quote: "https://images.unsplash.com/photo-1566576912321-d58dd7a3f46f?w=1200&q=80",
  careers: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=80",
  apply: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=1200&q=80",
  privacy: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80",
  terms: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1200&q=80",
  notfound: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1200&q=80",
  default: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1200&q=80",
};

export function CareerPopup() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        className="btn btn-primary btn-full"
        onClick={() => setOpen(true)}
        aria-label="Open career application form"
      >
        Apply Now
      </button>

      {open && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Apply for a position"
        >
          <div className="modal">
            <button className="modal-close" onClick={() => setOpen(false)} aria-label="Close">
              &times;
            </button>
            <h2 className="modal-title">Apply for a Position</h2>
            <p className="modal-subtitle">
              Join Safelink Logistics. Submit your application below and we&rsquo;ll be in touch.
            </p>
            <form className="modal-form" noValidate>
              <div className="field">
                <label>Position applying for</label>
                <select required>
                  <option value="">Select a position</option>
                  <option>Transcriptionist</option>
                  <option>Bookkeeper</option>
                  <option>Freelance Writer</option>
                  <option>Sales Representative</option>
                  <option>Recruiter</option>
                  <option>Content Marketer</option>
                  <option>Inbound Call Agent</option>
                  <option>Accounting Clerk</option>
                  <option>Payroll Clerk</option>
                  <option>Administrative Assistant</option>
                  <option>Bookkeeping Clerk</option>
                  <option>Front Desk Clerk</option>
                  <option>Typist Clerk</option>
                  <option>Project Manager</option>
                  <option>Operations Manager</option>
                  <option>Dispatcher</option>
                  <option>Copywriter</option>
                  <option>Medical Coder</option>
                  <option>Social Media Manager</option>
                  <option>Customer Service Representative</option>
                  <option>Sales Associate</option>
                  <option>Data Analyst</option>
                  <option>Virtual Assistant</option>
                  <option>Data Entry Clerk</option>
                </select>
              </div>
              <div className="field">
                <label>Full name</label>
                <input type="text" required />
              </div>
              <div className="field">
                <label>Email</label>
                <input type="email" required />
              </div>
              <div className="field">
                <label>Phone number</label>
                <input type="tel" required />
              </div>
              <div className="field">
                <label>Country</label>
                <select required>
                  <option value="">Select a country</option>
                  <option>United States</option>
                  <option>United Kingdom</option>
                  <option>Germany</option>
                  <option>France</option>
                  <option>Spain</option>
                  <option>Italy</option>
                  <option>Netherlands</option>
                  <option>Belgium</option>
                  <option>Poland</option>
                  <option>Sweden</option>
                  <option>Norway</option>
                  <option>Denmark</option>
                  <option>Ireland</option>
                  <option>Portugal</option>
                  <option>Austria</option>
                  <option>Switzerland</option>
                </select>
              </div>
              <div className="field">
                <label>City</label>
                <input type="text" required />
              </div>
              <div className="field">
                <label>Work type</label>
                <select required>
                  <option value="">Full-time / Part-time / Contract</option>
                  <option>Full-time</option>
                  <option>Part-time</option>
                  <option>Contract</option>
                </select>
              </div>
              <div className="field">
                <label>Years of experience</label>
                <input type="number" min="0" required />
              </div>
              <div className="field">
                <label>LinkedIn or portfolio URL (optional)</label>
                <input type="url" />
              </div>
              <div className="field">
                <label>Cover message</label>
                <textarea rows={4} required />
              </div>
              <div className="field">
                <label>Resume upload (PDF, DOC, DOCX; max 5 MB)</label>
                <input type="file" accept=".pdf,.doc,.docx" required />
              </div>
              <div className="field checkbox-field">
                <label>
                  <input type="checkbox" required />
                  I consent to the processing of my personal data for recruitment purposes.
                </label>
              </div>
              <button className="btn btn-primary btn-full" type="submit" disabled={false}>
                Submit Application
              </button>
              <p className="modal-note">
                Already browsing? <Link to="/careers" onClick={() => setOpen(false)}>View all open roles &rarr;</Link>
              </p>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export function HeroImage({ page = "default", alt = "Safelink Logistics", className, src }: { page?: string; alt?: string; className?: string; src?: string }) {
  const imageSrc = src || HERO_IMAGES[page] || HERO_IMAGES.default;
  return (
    <img
      src={imageSrc}
      alt={alt}
      className={`hero-image ${className || ""}`}
      loading="lazy"
      decoding="async"
      width={1200}
      height={600}
    />
  );
}
