import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { jumpToTop } from "../hooks/smooth.js";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  // Instant, because the page wipe covers the jump.
  useLayoutEffect(() => {
    jumpToTop();
  }, [pathname]);

  return null;
}
