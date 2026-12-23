import { SEO, JsonLd } from "../components/common/SEO";
import { HeroImage } from "../components/features/CareerPopup";
import { useState } from "react";

const DEMO_RESULT = {
  status: "Delivered",
  origin: "Chicago, IL, USA",
  destination: "London, UK",
  eta: "2026-12-10",
};

export default function Track() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setShowResult(true);
  };

  return (
    <div className="section container">
      <SEO title="Track Shipment" description="Track your shipment with Safelink Logistics." path="/track" />
      <JsonLd />
      <div className="section hero-region">
        <div className="hero-banner" style={{ position: "relative", borderRadius: 16, overflow: "hidden", marginBottom: 32, height: 300 }}>
          <HeroImage page="track" alt="Safelink Logistics tracking system" className="banner-img" />
          <div className="banner-overlay" />
          <div className="banner-content">
            <h1>Track a Shipment</h1>
            <p>Enter your tracking number to check the status of your shipment.</p>
          </div>
        </div>
      </div>
      <div className="track-wrap">
        <form onSubmit={handleSubmit} className="track-input-group" noValidate>
          <input
            type="text"
            placeholder="Enter tracking number"
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
            required
          />
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? "Checking..." : "Track"}
          </button>
        </form>
        {showResult && (
          <div className="track-result">
            <h3>Shipment #{trackingNumber || "1234567890"}</h3>
            <p><strong>Status:</strong> {DEMO_RESULT.status}</p>
            <p><strong>Origin:</strong> {DEMO_RESULT.origin}</p>
            <p><strong>Destination:</strong> {DEMO_RESULT.destination}</p>
            <p><strong>Estimated delivery:</strong> {DEMO_RESULT.eta}</p>
            <p style={{ marginTop: 12, color: "#5A6473", fontSize: 13 }}>
              TODO: replace demo result with real tracking API integration via services/.
            </p>
          </div>
        )}
        {!showResult && (
          <p style={{ color: "#5A6473", marginTop: 16 }}>Tracking API coming soon. Demo result shown above.</p>
        )}
      </div>
    </div>
  );
}
