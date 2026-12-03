import { Link } from "react-router-dom";
import BrandMark from "./BrandMark.jsx";

// Shared list for portfolio projects and blog posts.
export default function EntryList({ items, base, emptyText, showDate = false }) {
  if (items.length === 0) {
    return (
      <div className="empty" data-reveal>
        <BrandMark />
        <p>{emptyText}</p>
        <Link to="/contact" className="btn">Start a project</Link>
      </div>
    );
  }

  return (
    <div className="entries">
      {items.map((item) => (
        <Link key={item.slug} to={`${base}/${item.slug}`} className="entry" data-reveal>
          <div className="entry__media">
            {item.cover_url ? <img src={item.cover_url} alt={item.title} loading="lazy" /> : <BrandMark />}
          </div>
          <h2>{item.title}</h2>
          {item.excerpt && <p>{item.excerpt}</p>}
          {showDate && item.created_at && (
            <time dateTime={item.created_at}>{new Date(item.created_at).toLocaleDateString()}</time>
          )}
        </Link>
      ))}
    </div>
  );
}
