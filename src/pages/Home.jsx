import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";
import HeroStage from "../components/HeroStage.jsx";
import ProcessBuild from "../components/ProcessBuild.jsx";
import InkText from "../components/InkText.jsx";
import Closing from "../components/Closing.jsx";
import Tag from "../components/Tag.jsx";
import Marquee from "../components/Marquee.jsx";
import WorkGallery from "../components/WorkGallery.jsx";

const services = [
  ["Business websites", "Fast, responsive company sites with clear messaging, lead capture, and content that is easy to maintain."],
  ["Web applications", "Custom React and Node.js tools for workflows that need more than a static website."],
  ["Dashboards and portals", "Secure interfaces for managing leads, content, users, projects, and internal operations."],
];

const faqs = [
  ["Can you redesign an existing website?", "Yes. The first step is reviewing the current site, content, analytics if available, and the business goals behind the redesign."],
  ["Do you build admin panels?", "Yes. React, Express, MySQL, authentication, and admin routes are the kind of stack CeylonTech Labs can build and maintain."],
  ["Can we start without every detail finalized?", "Yes. A short discovery phase can turn rough ideas into a launch plan, content list, and phased scope."],
  ["How do I request a quote?", "Use the contact form with your project type, budget range, timeline, and a few details. WhatsApp is available for quick first messages."],
];

export default function Home() {
  return (
    <>
      <SEO
        title="Website Services Company"
        description="CeylonTech Labs designs and builds modern websites, web applications, dashboards, and support workflows for Sri Lankan and international clients."
      />
      <HeroStage />

      <section className="section">
        <div className="container">
          <Tag>Services</Tag>
          <div className="rows">
            {services.map(([title, text]) => (
              <Link to="/services" className="row" key={title} data-reveal>
                <h3>{title}</h3>
                <p>{text}</p>
                <svg viewBox="0 0 50 80" aria-hidden="true"><path d="M6 6l38 34L6 74" /></svg>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Marquee />

      <WorkGallery />

      <ProcessBuild />

      <section className="section">
        <div className="container">
          <Tag>Why CeylonTech Labs</Tag>
          <InkText text="Focused engineering with a polished client experience." />
          <div className="why__points">
            <div data-reveal>
              <h3>Clear communication</h3>
              <p>Milestones, priorities, and launch requirements stay visible from the start.</p>
            </div>
            <div data-reveal>
              <h3>Full-stack delivery</h3>
              <p>Frontend, backend, forms, content workflows, and deployment support can be handled together.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section faq">
        <div className="container faq__grid">
          <div>
            <Tag>Questions</Tag>
            <h2 className="heading">Before we start.</h2>
          </div>
          <div>
            {faqs.map(([question, answer]) => (
              <details key={question} name="faq">
                <summary>
                  {question}
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg>
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Closing
        tag="Ready when you are"
        title="Tell us what you need to build."
        text="Share your goals, timeline, and budget range. We will reply with the next practical step instead of a generic sales pitch."
        action="Start the quote request"
      />
    </>
  );
}
