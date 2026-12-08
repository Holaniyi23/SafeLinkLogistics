import { Link, NavLink } from "react-router-dom";

export function Logo() {
  return <span className="logo">Safelink Logistics</span>;
}

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" aria-label="Safelink Logistics home"><Logo /></Link>
        <nav aria-label="Primary">
          <ul className="nav-list">
            <li><NavLink to="/">Home</NavLink></li>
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
        <div>
          <strong>Safelink Logistics</strong>
          <p>Reliable logistics across the USA, UK and Europe.</p>
        </div>
        <div>
          <h4>Services</h4>
          <ul><li>Freight</li><li>Parcel & Express</li><li>Warehousing</li><li>Supply Chain</li><li>Last-mile</li><li>Customs</li></ul>
        </div>
        <div>
          <h4>Regions</h4>
          <ul><li>USA</li><li>United Kingdom</li><li>Europe</li></ul>
        </div>
        <div>
          <h4>Company</h4>
          <ul>
            <li><Link to="/careers">Careers</Link></li>
            <li><Link to="/privacy">Privacy</Link></li>
            <li><Link to="/terms">Terms</Link></li>
            <li><Link to="/quote">Contact</Link></li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">© Safelink Logistics. All rights reserved.</div>
    </footer>
  );
}
