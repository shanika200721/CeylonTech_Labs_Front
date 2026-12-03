import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../hooks/motion.js";

const items = ["Business websites", "Web applications", "Dashboards", "Portals", "Redesigns", "Support"];

// A band of words that drifts sideways and speeds up, or turns around,
// with the direction and speed of your scrolling.
export default function Marquee() {
  const band = useRef(null);
  const row = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const anim = row.current.animate(
      [{ transform: "translateX(0)" }, { transform: "translateX(-50%)" }],
      { duration: 36000, iterations: Infinity }
    );
    let lastY = window.scrollY;
    let speed = 1;
    let frame = 0;
    let visible = false;
    const tick = () => {
      const y = window.scrollY;
      const v = y - lastY;
      lastY = y;
      const target = (v < 0 ? -1 : 1) * (1 + Math.min(Math.abs(v) / 6, 5));
      speed += ((v === 0 ? Math.sign(speed) : target) - speed) * 0.08;
      anim.playbackRate = speed;
      frame = visible ? requestAnimationFrame(tick) : 0;
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        anim.play();
        if (!frame) frame = requestAnimationFrame(tick);
      } else anim.pause();
    });
    io.observe(band.current);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
      anim.cancel();
    };
  }, []);

  const words = [...items, ...items];
  return (
    <div className="marquee" ref={band} aria-hidden="true">
      <div className="marquee__row" ref={row}>
        {[0, 1].map((copy) => (
          <span key={copy}>
            {words.map((word, i) => (
              <span key={i} className={i % 2 ? "marquee__ghost" : ""}>{word}<b>/</b></span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
