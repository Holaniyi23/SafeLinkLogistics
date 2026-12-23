import { SEO, JsonLd } from "../components/common/SEO";
import { HeroImage } from "../components/features/CareerPopup";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="section container">
      <SEO title="404 - Page Not Found" description="The page you are looking for does not exist." path="/404" />
      <JsonLd />
      <div className="section hero-region">
        <HeroImage page="notfound" alt="Safelink Logistics page not found" />
      </div>
      <div className="not-found">
        <h1>404</h1>
        <p>Page not found.</p>
        <Link className="btn btn-primary" to="/">Return to Home</Link>
      </div>
    </div>
  );
}
