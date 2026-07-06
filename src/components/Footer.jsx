// Concept 1: Functional Component
// Concept 2: JSX

import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="fitguide-footer">
      <div className="container">
        <div className="row g-5">
          {/* Brand */}
          <div className="col-md-4">
            <span className="footer-brand">FitGuide</span>
            <p className="footer-tagline">
              Your all-in-one fitness companion. Train smarter, eat better, live
              stronger.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-2 col-6">
            <p className="footer-heading">Explore</p>
            <ul className="footer-links">
              <li>
                <a href="#features">Exercises</a>
              </li>
              <li>
                <a href="#levels">Plans</a>
              </li>
              <li>
                <a href="#features">Nutrition</a>
              </li>
              <li>
                <a href="#cta">Contact</a>
              </li>
            </ul>
          </div>

          {/* Account */}
          <div className="col-md-2 col-6">
            <p className="footer-heading">Account</p>
            <ul className="footer-links">
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link to="/register">Register</Link>
              </li>
              <li>
                <Link to="/admin">Admin Panel</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4">
            <p className="footer-heading">Get In Touch</p>
            <p
              style={{
                fontSize: "0.85rem",
                color: "rgba(255,255,255,0.4)",
                lineHeight: 1.8,
              }}
            >
              Have questions about your training?
              <br />
              📧 support@fitguide.com
              <br />
              📍 Abbottabad, Pakistan
            </p>
          </div>
        </div>

        <hr className="footer-divider" />
        <p className="footer-bottom text-center mb-0">
          © 2025 FitGuide — All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
