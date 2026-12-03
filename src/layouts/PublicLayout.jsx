import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { prefersReducedMotion, useReveal } from "../hooks/motion.js";
import { startSmoothScroll } from "../hooks/smooth.js";

export default function PublicLayout() {
  const { pathname } = useLocation();
  const wipe = useRef(null);
  const lastPath = useRef(pathname);
  useReveal(pathname);
  useEffect(() => startSmoothScroll(), []);

  // Page change: the logo disc fills the screen, then shrinks into the corner.
  useEffect(() => {
    if (lastPath.current === pathname) return;
    lastPath.current = pathname;
    if (prefersReducedMotion()) return;
    wipe.current.animate(
      [
        { transform: "scale(1)", opacity: 1 },
        { transform: "scale(0.12)", opacity: 1, offset: 0.85 },
        { transform: "scale(0.1)", opacity: 0 },
      ],
      { duration: 600, easing: "cubic-bezier(0.7,0,0.3,1)" }
    );
  }, [pathname]);

  return (
    <div className="site-shell">
      <a className="skip" href="#main">Skip to content</a>
      <Navbar />
      <main className="site-main" id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
      <div className="wipe" ref={wipe} aria-hidden="true" />
    </div>
  );
}
