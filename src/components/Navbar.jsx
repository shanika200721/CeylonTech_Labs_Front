import { useEffect, useRef, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import BrandMark from "./BrandMark.jsx";

const links = [
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/about", label: "About" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const progress = useRef(null);

  // Thin crimson line under the bar that fills as you read down the page.
  useEffect(() => {
    let frame = 0;
    const draw = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(draw); };
    draw();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="site-nav">
      <div className="site-nav__inner container">
        <Link to="/" className="site-nav__brand" onClick={close} aria-label="CeylonTech Labs home">
          <BrandMark />
          <img src="/wordmark.png" alt="" width="383" height="56" />
        </Link>

        <button
          className={`site-nav__toggle ${open ? "is-open" : ""}`}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="site-links"
          onClick={() => setOpen((value) => !value)}
        >
          <svg viewBox="0 0 40 24" aria-hidden="true">
            <path className="t-l" d="M12 4 4 12l8 8" />
            <path className="t-s" d="M23 3l-6 18" />
            <path className="t-r" d="M28 4l8 8-8 8" />
          </svg>
        </button>

        <nav id="site-links" className={`site-nav__links ${open ? "is-open" : ""}`} aria-label="Primary navigation">
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={close}
              className={({ isActive }) => `site-nav__link ${isActive ? "is-active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
          <Link to="/contact" className="btn site-nav__cta" onClick={close}>Request a quote</Link>
        </nav>
      </div>
      <div className="site-nav__progress" ref={progress} aria-hidden="true" />
    </header>
  );
}
