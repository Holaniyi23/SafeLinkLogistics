import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export function PrivacyNotice() {
  const [shown, setShown] = useState(true);

  useEffect(() => {
    const accepted = localStorage.getItem("safelink_privacy_consent");
    if (accepted) setShown(false);
  }, []);

  const accept = () => {
    localStorage.setItem("safelink_privacy_consent", "true");
    setShown(false);
  };

  if (!shown) return null;

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-label="Privacy policy">
      <div className="modal">
        <button className="modal-close" onClick={accept} aria-label="Close">
          &times;
        </button>
        <div className="icon icon-trust" aria-hidden="true">
          &#x1F512;
        </div>
        <h2 className="modal-title">Privacy Policy</h2>
        <p className="modal-subtitle">
          We collect the information you submit through our quote and application forms (name, email, phone, location, resume, and cover message)
          to process your requests. Your data is stored securely, is never sold to third parties, and you may request access, correction, or
          deletion at any time.
        </p>
        <div className="modal-actions">
          <Link to="/privacy" className="btn btn-outline">Read full policy</Link>
          <button className="btn btn-primary" onClick={accept}>
            I agree
          </button>
        </div>
      </div>
    </div>
  );
}
