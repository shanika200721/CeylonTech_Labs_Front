import { useCallback, useRef } from "react";
import { clamp01, useScrollProgress } from "../hooks/motion.js";

const measure = (rect) =>
  clamp01((window.innerHeight * 0.88 - rect.top) / (window.innerHeight * 0.5));

// Heading whose words fill with ink as it scrolls up the screen.
export default function InkText({ text }) {
  const ref = useRef(null);
  const draw = useCallback((p) => {
    const words = ref.current?.children ?? [];
    for (let i = 0; i < words.length; i++) {
      words[i].style.opacity = 0.16 + 0.84 * clamp01(p * (words.length + 1) - i);
    }
  }, []);
  useScrollProgress(ref, measure, draw);

  return (
    <h2 className="display" ref={ref}>
      {text.split(" ").map((word, i) => <span key={i}>{word} </span>)}
    </h2>
  );
}
