import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Tag from "./Tag.jsx";

const steps = [
  ["Discover", "Clarify goals, users, scope, constraints, and the content needed for launch."],
  ["Design", "Create the page structure, interface direction, and key flows before build work begins."],
  ["Build", "Develop the frontend, backend, integrations, and admin tooling in working increments."],
  ["Launch", "Deploy, test, hand over the workflow, and plan practical support after release."],
];

// A web page that assembles itself as the four steps scroll past.
export default function ProcessBuild() {
  const [active, setActive] = useState(0);
  const list = useRef(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(Number(entry.target.dataset.step));
        }
      },
      { rootMargin: "-58% 0px -40% 0px" }
    );
    [...list.current.children].forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className="process">
      <div className="container">
        <div className="process__head">
          <div>
            <Tag>Process</Tag>
            <h2 className="heading">A calm path from idea to launch.</h2>
          </div>
          <div>
            <p>
              Every project needs a scope that matches the business, not a one-size package.
              The workflow keeps decisions visible and avoids vague handovers.
            </p>
            <Link to="/contact" className="btn">Discuss a project</Link>
          </div>
        </div>

        <div className="process__body">
          <div className="process__view">
            <div className="window" data-stage={active} aria-hidden="true">
              <div className="window__bar"><i /><i /><i /></div>
              <div className="window__page">
                <span className="blk blk--nav" />
                <span className="blk blk--h1" />
                <span className="blk blk--h2" />
                <span className="blk blk--btn" />
                <span className="blk blk--img" />
                <span className="blk blk--c1" />
                <span className="blk blk--c2" />
                <span className="blk blk--c3" />
              </div>
            </div>
            <p className="process__note">
              <strong>Production-ready delivery</strong>
              Clear pages, working forms, admin protection, SEO basics, and support paths.
            </p>
          </div>

          <ol className="process__steps" ref={list}>
            {steps.map(([title, text], i) => (
              <li key={title} data-step={i} className={i === active ? "is-active" : ""}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
