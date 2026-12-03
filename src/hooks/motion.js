import { useEffect } from "react";

export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const clamp01 = (n) => Math.min(1, Math.max(0, n));

// Progress of p between a and b, eased in and out.
export const segment = (p, a, b) => {
  const t = clamp01((p - a) / (b - a));
  return t * t * (3 - 2 * t);
};

// Adds .is-in to every [data-reveal] element the first time it is seen.
export function useReveal(key) {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px" }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [key]);
}

// Calls draw(p) with a smoothed scroll progress. measure(rect) returns the raw
// 0..1 progress. Frames run only while the element is near the screen and moving.
export function useScrollProgress(ref, measure, draw) {
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    let current = measure(el.getBoundingClientRect());
    let frame = 0;
    let visible = false;

    const tick = () => {
      frame = 0;
      const target = measure(el.getBoundingClientRect());
      current += (target - current) * 0.22;
      if (Math.abs(target - current) < 0.0005) current = target;
      draw(current);
      if (current !== target && visible) frame = requestAnimationFrame(tick);
    };
    const wake = () => {
      if (visible && !frame) frame = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      // Leaving the screen: settle on the final state instead of freezing midway.
      if (!visible) {
        current = measure(el.getBoundingClientRect());
        draw(current);
      }
      wake();
    });
    io.observe(el);
    draw(current);
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
    };
  }, [ref, measure, draw]);
}
