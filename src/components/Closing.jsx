import { useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import Tag from "./Tag.jsx";
import { clamp01, useScrollProgress } from "../hooks/motion.js";

const measure = (rect) => clamp01((window.innerHeight - rect.top) / (window.innerHeight * 0.9));

// Crimson closing band. Scroll pulls the two brackets open around the message.
export default function Closing({ tag, title, text, action }) {
  const ref = useRef(null);
  const draw = useCallback((p) => ref.current?.style.setProperty("--p", p.toFixed(4)), []);
  useScrollProgress(ref, measure, draw);

  return (
    <section className="closing" ref={ref}>
      <svg className="closing__b closing__b--l" viewBox="0 0 50 80" aria-hidden="true"><path d="M44 6 6 40l38 34" /></svg>
      <svg className="closing__b closing__b--r" viewBox="0 0 50 80" aria-hidden="true"><path d="M6 6l38 34L6 74" /></svg>
      <div className="closing__inner">
        <Tag>{tag}</Tag>
        <h2 className="heading">{title}</h2>
        <p>{text}</p>
        <Link to="/contact" className="btn btn--light">{action}</Link>
      </div>
    </section>
  );
}
