// A live project. The whole card links to the site, which opens in a new tab.
// On a mouse, the card tilts toward the pointer and a "Visit" disc follows it.
export default function ProjectCard({ project, index }) {
  const onMove = (event) => {
    if (event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width;
    const y = (event.clientY - box.top) / box.height;
    event.currentTarget.style.setProperty("--mx", `${x * 100}%`);
    event.currentTarget.style.setProperty("--my", `${y * 100}%`);
    event.currentTarget.style.setProperty("--rx", `${(0.5 - y) * 6}deg`);
    event.currentTarget.style.setProperty("--ry", `${(x - 0.5) * 8}deg`);
  };
  const onLeave = (event) => {
    event.currentTarget.style.setProperty("--rx", "0deg");
    event.currentTarget.style.setProperty("--ry", "0deg");
  };

  return (
    <a
      className="project"
      href={project.url}
      target="_blank"
      rel="noreferrer"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ "--tilt": index % 2 ? "0.8deg" : "-0.8deg" }}
    >
      <div className="project__frame">
        <div className="project__bar" aria-hidden="true">
          <i /><i /><i />
          <span>{project.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
        </div>
        <div className="project__shot">
          <img src={project.cover_url} alt={`Home page of the ${project.title} website`} width="1440" height="900" loading="lazy" />
        </div>
        <span className="project__visit" aria-hidden="true">Visit<br />site</span>
      </div>
      <div className="project__text">
        <span className="project__num" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
        <div>
          <p className="project__cat">{project.category}</p>
          <h3>{project.title}</h3>
          <p>{project.excerpt}</p>
          <span className="project__link">Visit the live site<span className="sr-only"> (opens in a new tab)</span></span>
        </div>
      </div>
    </a>
  );
}
