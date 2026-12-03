import { useId, useState } from "react";
import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import { EMAIL, WHATSAPP_URL } from "../content/site.js";

const initialForm = {
  name: "",
  email: "",
  phone: "",
  projectType: "",
  budget: "",
  timeline: "",
  message: "",
};

const projectTypes = [
  "Business website",
  "Portfolio website",
  "E-commerce or catalogue",
  "Web application",
  "Dashboard or portal",
  "Website redesign",
  "Maintenance and support",
];
const budgets = ["Under LKR 150,000", "LKR 150,000 - 300,000", "LKR 300,000 - 600,000", "LKR 600,000+"];
const timelines = ["As soon as possible", "2 - 4 weeks", "1 - 3 months", "Planning for later"];

function buildMessage(form) {
  const lines = ["Hi CeylonTech Labs,", "", `My name is ${form.name}.`, `Email: ${form.email}`];
  if (form.phone) lines.push(`Phone: ${form.phone}`);
  lines.push(
    `Project type: ${form.projectType}`,
    `Budget: ${form.budget || "Not sure yet"}`,
    `Timeline: ${form.timeline || "Flexible"}`,
    "",
    form.message
  );
  return lines.join("\n");
}

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = "Please enter a valid email address.";
  if (!form.projectType) errors.projectType = "Please choose a project type.";
  if (form.message.trim().length < 20) errors.message = "Please add at least 20 characters about the project.";
  return errors;
}

// There is no server: the form writes the message and hands it to the
// visitor's own WhatsApp or email app, where they press send.
export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [handedTo, setHandedTo] = useState("");

  const bind = (key) => ({
    name: key,
    value: form[key],
    error: errors[key],
    onChange: (event) => {
      const { value } = event.target;
      setForm((current) => ({ ...current, [key]: value }));
      setErrors((current) => ({ ...current, [key]: "" }));
      setHandedTo("");
    },
  });

  const onSubmit = (event) => {
    event.preventDefault();
    const next = validate(form);
    setErrors(next);
    const firstInvalid = Object.keys(initialForm).find((key) => next[key]);
    if (firstInvalid) {
      event.currentTarget.elements.namedItem(firstInvalid).focus();
      return;
    }

    const text = encodeURIComponent(buildMessage(form));
    if (event.nativeEvent.submitter?.value === "email") {
      const subject = encodeURIComponent(`Quote request: ${form.projectType}`);
      window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${text.replaceAll("%0A", "%0D%0A")}`;
      setHandedTo("Your email app");
      return;
    }
    const href = `${WHATSAPP_URL}?text=${text}`;
    const tab = window.open(href, "_blank");
    if (tab) tab.opener = null;
    else window.location.href = href;
    setHandedTo("WhatsApp");
  };

  return (
    <>
      <SEO title="Contact" description="Request a website or web application quote from CeylonTech Labs." />
      <PageHero tag="Quote request" glyph="angle" title="Tell us what you want to build.">
        Share the basics and we will reply with the most useful next step: a quick
        clarification, a scope recommendation, or a quote path.
      </PageHero>

      <section className="section container contact">
        <form onSubmit={onSubmit} noValidate>
          <Field label="Name" autoComplete="name" {...bind("name")} />
          <Field label="Email" type="email" autoComplete="email" {...bind("email")} />
          <Field label="Phone / WhatsApp" type="tel" autoComplete="tel" {...bind("phone")} />
          <Field label="Project type" options={projectTypes} empty="Select one" {...bind("projectType")} />
          <Field label="Budget range" options={budgets} empty="Not sure yet" {...bind("budget")} />
          <Field label="Timeline" options={timelines} empty="Flexible" {...bind("timeline")} />
          <Field
            label="Project details"
            rows={6}
            placeholder="Tell us about your goals, required pages or features, audience, and any reference websites."
            {...bind("message")}
          />
          <div className="actions field--wide">
            <button type="submit" value="whatsapp" className="btn">Send on WhatsApp</button>
            <button type="submit" value="email" className="btn btn--outline">Send by email</button>
          </div>
          <p className="field--wide contact__status" role="status">
            {handedTo && `${handedTo} should now be open with your request filled in. Press send there to reach us.`}
          </p>
        </form>

        <aside>
          <h2>Prefer a quick message?</h2>
          <p>
            Email or WhatsApp works well for a first conversation. Include your project
            type, desired launch window, and any reference links.
          </p>
          <a className="btn btn--light" href={WHATSAPP_URL} target="_blank" rel="noreferrer">Message on WhatsApp</a>
          <a className="btn btn--ghost" href={`mailto:${EMAIL}`}>Email CeylonTech Labs</a>
          <ul className="stack">
            <li>Sri Lanka</li><li>GMT+5:30</li><li>Remote friendly</li>
          </ul>
          <p>Your details are used only to respond to your project request.</p>
        </aside>
      </section>
    </>
  );
}

function Field({ label, error, options, empty, ...props }) {
  const id = useId();
  const shared = {
    ...props,
    id,
    className: "field__input",
    "aria-invalid": Boolean(error),
    "aria-describedby": error ? `${id}-error` : undefined,
  };
  let control = <input {...shared} />;
  if (props.rows) control = <textarea {...shared} />;
  if (options) {
    control = (
      <select {...shared}>
        <option value="">{empty}</option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    );
  }
  return (
    <div className={`field ${props.rows ? "field--wide" : ""}`}>
      <label htmlFor={id}>{label}</label>
      {control}
      {error && <span className="field__error" id={`${id}-error`}>{error}</span>}
    </div>
  );
}
