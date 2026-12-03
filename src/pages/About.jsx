import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import Closing from "../components/Closing.jsx";

const values = [
  ["Clarity", "Plain-language decisions, visible scope, and fewer surprises during delivery."],
  ["Maintainability", "Code and content structures that can keep evolving after launch."],
  ["Responsiveness", "Interfaces that work across mobile, tablet, and desktop from day one."],
  ["Trust", "Secure authentication, sensible access control, and no unnecessary exposure of admin areas."],
];

export default function About() {
  return (
    <>
      <SEO
        title="About"
        description="Learn how CeylonTech Labs works on websites, web applications, dashboards, and support."
      />
      <PageHero
        tag="About"
        glyph="round"
        title="A focused web engineering partner based in Sri Lanka."
      >
        CeylonTech Labs builds websites and web systems for clients who need careful
        product thinking, clean interfaces, and dependable implementation.
      </PageHero>

      <section className="work">
        <div className="container work__grid">
          <h2 className="heading">How we work</h2>
          <div data-reveal>
            <p>
              We work across React frontends, Express backends, MySQL databases, contact lead
              workflows, blog and portfolio content, and protected admin areas. Our services
              are designed around that practical full-stack capability.
            </p>
            <p>
              We avoid claiming client counts, awards, or outcomes that are not documented.
              Instead, the site focuses on the work CeylonTech Labs can clearly support:
              websites, dashboards, web applications, integrations, and maintenance.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container values">
          {values.map(([title, text]) => (
            <div key={title} data-reveal>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </section>

      <Closing
        tag="Next step"
        title="Bring the business problem. We will help shape the build."
        text="A good first brief includes the goal, audience, pages or features needed, timeline, budget range, and examples of sites you like."
        action="Contact CeylonTech Labs"
      />
    </>
  );
}
