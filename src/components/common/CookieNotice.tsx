import { useEffect, useState } from "react";

export function CookieNotice() {
  const [shown, setShown] = useState(true);

  useEffect(() => {
    const accepted = localStorage.getItem("safelink_cookie_consent");
    if (accepted) setShown(false);
  }, []);

  const accept = () => {
    localStorage.setItem("safelink_cookie_consent", "true");
    setShown(false);
  };

  if (!shown) return null;

  return (
    <div className="cookie-banner" role="region" aria-label="Cookie notice">
      <p>
        We use essential cookies to make our site work. By continuing, you agree to our{" "}
        <a href="/privacy">Privacy Policy</a>.
      </p>
      <button className="btn btn-primary" onClick={accept}>Accept</button>
    </div>
  );
}
