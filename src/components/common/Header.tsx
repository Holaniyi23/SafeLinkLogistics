import { Link, NavLink } from "react-router-dom";
import logoImage from "../../assets/logo.png";

export function Logo() {
  return (
    <Link to="/" aria-label="Safelink Logistics home" className="logo">
      <img src={logoImage} alt="Safelink Logistics" width="34" height="34" />
      <span>Safelink Logistics</span>
    </Link>
  );
}

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo />
        <button className="mobile-menu-btn" aria-label="Open menu" aria-expanded="false">
          &#x2630;
        </button>
        <nav aria-label="Primary">
          <ul className="nav-list">
            <li><NavLink to="/" end>Home</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/services">Services</NavLink></li>
            <li><NavLink to="/coverage">Coverage</NavLink></li>
            <li><NavLink to="/track">Track</NavLink></li>
            <li><NavLink to="/quote">Get a Quote</NavLink></li>
            <li><NavLink to="/careers">Careers</NavLink></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" aria-label="Safelink Logistics home" className="logo">
            <img src={logoImage} alt="Safelink Logistics" width="30" height="30" />
            <span>Safelink Logistics</span>
          </Link>
          <p>Reliable freight, parcel, warehousing, and supply chain services across the USA, United Kingdom and Europe.</p>
        </div>
        <div>
          <h4>Services</h4>
          <ul><li>Freight</li><li>Parcel &amp; Express</li><li>Warehousing</li><li>Supply Chain</li><li>Last-mile</li><li>Customs</li></ul>
        </div>
        <div>
          <h4>Regions</h4>
          <ul><li>USA</li><li>United Kingdom</li><li>Europe</li></ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms of Service</Link></li>
            <li><Link to="/quote">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">© Safelink Logistics. All rights reserved.</div>
    </footer>
  );
}
