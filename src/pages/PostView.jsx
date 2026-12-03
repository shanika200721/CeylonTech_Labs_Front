import { useParams } from "react-router-dom";
import EntryView from "../components/EntryView.jsx";
import { posts } from "../content/posts.js";

export default function PostView() {
  const { slug } = useParams();
  return (
    <EntryView
      entry={posts.find((post) => post.slug === slug)}
      base="/blog"
      section="Blog"
      dateLabel="Published"
      fallback="Article by CeylonTech Labs."
      missing={{ title: "Post not found", text: "This blog article may have been unpublished or moved." }}
    />
  );
}
