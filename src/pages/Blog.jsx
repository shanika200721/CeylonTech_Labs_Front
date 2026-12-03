import SEO from "../components/SEO.jsx";
import PageHero from "../components/PageHero.jsx";
import EntryList from "../components/EntryList.jsx";
import { posts } from "../content/posts.js";

export default function Blog() {
  return (
    <>
      <SEO
        title="Blog"
        description="Thoughts on web development, design, and building digital products by CeylonTech Labs."
      />
      <PageHero tag="Blog" glyph="hash" title="Notes on websites, systems, and delivery.">
        Published articles appear here when they are ready for public readers.
      </PageHero>
      <section className="section container">
        <EntryList
          items={posts}
          base="/blog"
          showDate
          emptyText="No articles are published yet. This section is ready for real writing when the content is available."
        />
      </section>
    </>
  );
}
