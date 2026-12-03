import { Link } from "react-router-dom";
import SEO from "../components/SEO.jsx";
import BrandMark from "../components/BrandMark.jsx";

export default function NotFound() {
  return (
    <section className="container lost">
      <SEO title="Page not found" description="The requested page could not be found." />
      <BrandMark />
      <p className="lost__code">404</p>
      <h1 className="display">Page not found</h1>
      <p className="lede">The page you are looking for does not exist or has moved.</p>
      <Link to="/" className="btn">Back to home</Link>
    </section>
  );
}
