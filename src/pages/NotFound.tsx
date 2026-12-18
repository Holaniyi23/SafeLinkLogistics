import { SEO, JsonLd } from "../components/common/SEO";

export default function NotFound() {
  return (
    <div className="section container">
      <SEO title="404 - Page Not Found" description="The page you are looking for does not exist." path="/404" />
      <JsonLd />
      <h1>404</h1>
      <p>Page not found.</p>
    </div>
  );
}
