import { useCallback, useRef } from "react";
import { Link } from "react-router-dom";
import { BRACKET_LEFT, BRACKET_RIGHT, MARK_VIEWBOX, SLASH } from "./BrandMark.jsx";
import Words from "./Words.jsx";
import { clamp01, segment, useScrollProgress } from "../hooks/motion.js";

const measure = (rect) => {
  const travel = rect.height - window.innerHeight;
  return travel > 0 ? clamp01(-rect.top / travel) : 0;
};

// The logo opens up. On scroll the disc moves to the centre and floods the
// screen while its brackets slide to the edges and frame the next statement.
export default function HeroStage() {
  const track = useRef(null);
  const pin = useRef(null);
  const copy = useRef(null);
  const disc = useRef(null);
  const left = useRef(null);
  const slash = useRef(null);
  const right = useRef(null);
  const orbit = useRef(null);
  const reveal = useRef(null);

  const draw = useCallback((p) => {
    if (!pin.current) return;
    const W = pin.current.clientWidth;
    const H = pin.current.clientHeight;
    const D = disc.current.offsetWidth;
    const narrow = W < 860;

    const move = segment(p, 0, 0.5);
    const grow = segment(p, 0.12, 0.62);
    const part = segment(p, 0.2, 0.72);
    const dx = (W / 2 - (disc.current.offsetLeft + D / 2)) * move;
    const dy = (H / 2 - (disc.current.offsetTop + D / 2)) * move;

    const cover = (Math.hypot(W, H) / D) * 1.08;
    disc.current.style.transform = `translate(${dx}px, ${dy}px) scale(${1 + (cover - 1) * grow * grow})`;

    // Brackets: to the left and right edges on wide screens, top and bottom on phones.
    const edge = narrow ? H / 2 - D * 0.16 : W / 2 - Math.max(W * 0.08, D * 0.14);
    for (const [ref, side] of [[left, -1], [right, 1]]) {
      const home = side * D * 0.25;
      const x = narrow ? -home * part : (side * edge - home) * part;
      const y = narrow ? side * edge * part : 0;
      const turn = narrow ? 90 * part : 0;
      ref.current.style.transform = `translate(${dx + x}px, ${dy + y}px) rotate(${turn}deg)`;
    }
    slash.current.style.transform = `translate(${dx}px, ${dy}px) rotate(${part * 160}deg) scale(${1 - part})`;
    slash.current.style.opacity = 1 - segment(p, 0.3, 0.5);

    const orbiting = 1 - segment(p, 0, 0.12);
    orbit.current.style.opacity = orbiting;
    orbit.current.style.visibility = orbiting ? "visible" : "hidden";

    const fade = narrow ? 1 : 1 - segment(p, 0.08, 0.34);
    copy.current.style.opacity = fade;
    copy.current.style.visibility = fade ? "visible" : "hidden";

    const show = segment(p, 0.6, 0.82);
    reveal.current.style.opacity = show;
    reveal.current.style.transform = `translateY(${(1 - show) * 40}px)`;
  }, []);

  useScrollProgress(track, measure, draw);

  return (
    <section className="stage">
      <div className="stage__copy" ref={copy}>
        <div className="container">
          <h1 className="display" data-reveal>
            <Words text="Websites and systems built for serious business work." />
          </h1>
          <p className="lede" data-reveal>
            We design and develop polished business websites, custom web applications, and
            secure dashboards for organizations that need a dependable digital partner.
          </p>
          <div className="actions" data-reveal>
            <Link to="/contact" className="btn">Request a quote</Link>
            <Link to="/services" className="btn btn--outline">Explore services</Link>
          </div>
          <ul className="stack" data-reveal>
            <li>React</li><li>Node.js</li><li>MySQL</li><li>Responsive UI</li>
          </ul>
        </div>
      </div>

      <div className="stage__track" ref={track}>
        <div className="stage__pin" ref={pin}>
          <div aria-hidden="true">
            <div className="stage__shape stage__disc" ref={disc}><i /><b /></div>
            <svg className="stage__shape stage__left" ref={left} viewBox={MARK_VIEWBOX}><path d={BRACKET_LEFT} /></svg>
            <svg className="stage__shape stage__slash" ref={slash} viewBox={MARK_VIEWBOX}><path d={SLASH} /></svg>
            <svg className="stage__shape stage__right" ref={right} viewBox={MARK_VIEWBOX}><path d={BRACKET_RIGHT} /></svg>
            <div className="stage__shape stage__orbit" ref={orbit}>
              <div>
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="12" />
                  <path d="M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM5 12h14M12 5c-4 4-4 10 0 14M12 5c4 4 4 10 0 14" />
                </svg>
              </div>
            </div>
          </div>
          <div className="stage__reveal" ref={reveal}>
            <h2 className="heading">Practical digital products, not decorative pages.</h2>
            <p>
              CeylonTech Labs focuses on websites and web systems that explain your offer,
              capture enquiries, and give your team a reliable way to manage the work behind them.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
