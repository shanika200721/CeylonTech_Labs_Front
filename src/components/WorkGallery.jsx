import { useCallback, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Tag from "./Tag.jsx";
import ProjectCard from "./ProjectCard.jsx";
import { projects } from "../content/projects.js";
import { clamp01, useScrollProgress } from "../hooks/motion.js";

const NAV = 72;
const wide = () => window.matchMedia("(min-width: 860px) and (prefers-reduced-motion: no-preference)").matches;
const measure = (rect) => {
  const travel = rect.height - (window.innerHeight - NAV);
  return travel > 0 ? clamp01((NAV - rect.top) / travel) : 0;
};

// Selected work. On wide screens the section pins and the cards slide
// sideways as you scroll down; on phones it is a swipeable row.
export default function WorkGallery() {
  const section = useRef(null);
  const pin = useRef(null);
  const track = useRef(null);

  useEffect(() => {
    const size = () => {
      if (!wide()) {
        section.current.style.height = "";
        track.current.style.transform = "";
        return;
      }
      const travel = track.current.scrollWidth - pin.current.clientWidth;
      section.current.style.height = `${pin.current.offsetHeight + Math.max(0, travel)}px`;
    };
    const ro = new ResizeObserver(size);
    ro.observe(pin.current);
    ro.observe(track.current);
    return () => ro.disconnect();
  }, []);

  const draw = useCallback((p) => {
    if (!track.current || !wide()) return;
    const travel = track.current.scrollWidth - pin.current.clientWidth;
    track.current.style.transform = `translateX(${-p * travel}px)`;
    pin.current.style.setProperty("--p", p.toFixed(4));
  }, []);
  useScrollProgress(section, measure, draw);

  return (
    <section className="work-gallery" ref={section} aria-labelledby="work-title">
      <div className="work-gallery__pin" ref={pin}>
        <div className="work-gallery__track" ref={track}>
          <div className="work-gallery__intro">
            <Tag>Selected work</Tag>
            <h2 className="heading" id="work-title">Live sites you can explore.</h2>
            <p>Click a project to open the live website in a new tab.</p>
            <Link to="/portfolio" className="btn btn--outline">See all projects</Link>
          </div>
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
          <Link to="/contact" className="work-gallery__next">
            <span className="heading">Your project could be next.</span>
            <span className="btn">Request a quote</span>
          </Link>
        </div>
        <div className="work-gallery__bar" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}
