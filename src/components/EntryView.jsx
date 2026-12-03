import { Link } from "react-router-dom";
import MarkdownView from "./MarkdownView.jsx";
import SEO from "./SEO.jsx";

// Shared detail page for a portfolio project or a blog post.
export default function EntryView({ entry, base, section, dateLabel, fallback, missing }) {
  const back = <Link to={base} className="btn btn--outline">Back to {section.toLowerCase()}</Link>;

  if (!entry) {
    return (
      <div className="container article">
        <SEO title={missing.title} description={missing.text} />
        <h1 className="heading">{missing.title}</h1>
        <p className="lede">{missing.text}</p>
        {back}
      </div>
    );
  }

  return (
    <article className="container article">
      <SEO title={entry.title} description={entry.excerpt || fallback} />
      <p className="article__crumb"><Link to={base}>{section}</Link> / {entry.title}</p>
      <h1 className="heading">{entry.title}</h1>
      {entry.excerpt && <p className="lede">{entry.excerpt}</p>}
      {entry.created_at && (
        <p className="article__crumb">
          {dateLabel}:{" "}
          {new Date(entry.created_at).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}
        </p>
      )}
      {entry.cover_url && <img className="article__cover" src={entry.cover_url} alt={entry.title} />}
      <MarkdownView content={entry.content} />
      {back}
    </article>
  );
}
