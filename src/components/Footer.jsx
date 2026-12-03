import { Link } from "react-router-dom";
import BrandMark from "./BrandMark.jsx";
import { EMAIL, WHATSAPP_URL } from "../content/site.js";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__about">
          <Link to="/" className="site-footer__brand" aria-label="CeylonTech Labs home">
            <BrandMark />
            <img src="/wordmark.png" alt="" width="383" height="56" />
          </Link>
          <p>
            Websites, web applications, dashboards, and support for Sri Lankan organizations and
            remote-first clients.
          </p>
          <p>Based in Sri Lanka, working on GMT+5:30.</p>
        </div>

        <div>
          <h2>Explore</h2>
          <Link to="/services">Services</Link>
          <Link to="/portfolio">Portfolio</Link>
          <Link to="/about">About</Link>
          <Link to="/blog">Blog</Link>
        </div>

        <div>
          <h2>Contact</h2>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">WhatsApp: +94 70 558 4634</a>
          <Link to="/contact" className="site-footer__quote">Start a project</Link>
        </div>
      </div>
      <div className="container site-footer__bottom">
        <span>Copyright {new Date().getFullYear()} CeylonTech Labs. All rights reserved.</span>
        <span>Built with React.</span>
      </div>
    </footer>
  );
}
