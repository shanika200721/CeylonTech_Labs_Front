import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import ProjectCard from "../components/ProjectCard.jsx";
import Closing from "../components/Closing.jsx";
import { projects } from "../content/projects.js";

export default function Portfolio() {
  return (
    <>
      <SEO title="Portfolio" description="Explore live websites built by CeylonTech Labs." />
      <PageHero tag="Portfolio" glyph="square" title="Selected work and project notes.">
        Live websites and demos built by CeylonTech Labs. Click any project to explore the
        site itself.
      </PageHero>
      <section className="section container">
        <div className="projects">
          {projects.map((project, i) => (
            <div key={project.slug} data-reveal>
              <ProjectCard project={project} index={i} />
            </div>
          ))}
        </div>
      </section>
      <Closing
        tag="Next step"
        title="Your project could be next."
        text="Share your goals, timeline, and budget range. We will reply with the next practical step."
        action="Request a quote"
      />
    </>
  );
}
