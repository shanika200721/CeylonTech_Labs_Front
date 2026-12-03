import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import Closing from "../components/Closing.jsx";

const services = [
  {
    title: "Business Website Design & Development",
    for: "Small businesses, service providers, organizations, and new brands that need a credible online presence.",
    deliverables: ["Responsive website", "Contact or quote form", "SEO-ready page structure", "Deployment support"],
  },
  {
    title: "Portfolio & Personal Brand Websites",
    for: "Founders, creators, consultants, and professionals who need to present work clearly.",
    deliverables: ["Project showcase", "About and profile content", "Inquiry workflow", "Fast mobile experience"],
  },
  {
    title: "E-Commerce & Product Catalogues",
    for: "Businesses that need to present products, collect enquiries, or prepare for online sales.",
    deliverables: ["Product structure", "Searchable catalogue", "Inquiry or checkout planning", "Admin-friendly content model"],
  },
  {
    title: "Web Applications, Dashboards & Portals",
    for: "Teams that need custom workflows, secure data management, or internal tools.",
    deliverables: ["React interface", "Node.js API", "Authentication and roles", "Database-backed admin workflows"],
  },
  {
    title: "Website Redesign",
    for: "Organizations with an existing website that needs better structure, performance, trust, or conversion.",
    deliverables: ["Current-site review", "Information architecture", "Visual refresh", "Migration and launch checklist"],
  },
  {
    title: "Maintenance & Support",
    for: "Teams that want reliable updates after launch without hiring a full-time developer.",
    deliverables: ["Bug fixes", "Content updates", "Security updates", "Small enhancements"],
  },
];

export default function Services() {
  return (
    <>
      <SEO
        title="Services"
        description="Website design, web application development, dashboards, redesigns, and maintenance from CeylonTech Labs."
      />
      <PageHero
        tag="Services"
        glyph="braces"
        title="Website services for businesses that need clarity and momentum."
      >
        Choose a focused website, a custom web application, or an ongoing support path.
        Every engagement starts with the same question: what should this help your business do?
      </PageHero>

      <section className="deck container" aria-label="Service list">
        {services.map((service, i) => (
          <article className="deck__card" key={service.title} style={{ "--i": i }}>
            <h2 className="heading">{service.title}</h2>
            <div>
              <p><strong>Best for:</strong> {service.for}</p>
              <ul>
                {service.deliverables.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <Link to="/contact" className="btn">Ask about this service</Link>
            </div>
          </article>
        ))}
      </section>

      <Closing
        tag="Not sure where to start?"
        title="A short brief is enough for the first conversation."
        text="Send your project type, rough budget, timeline, and a few reference links. CeylonTech Labs can help shape that into a practical scope."
        action="Request a quote"
      />
    </>
  );
}
