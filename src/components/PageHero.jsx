import Tag from "./Tag.jsx";
import Words from "./Words.jsx";

// The logo disc, with a different pair of code marks for each page.
const glyphs = {
  braces: ["M218 140q-12 0-12 13v13q0 13-12 13 12 0 12 13v13q0 13 12 13", "M278 140q12 0 12 13v13q0 13 12 13-12 0-12 13v13q0 13-12 13"],
  square: ["M217 142h-24v74h24", "M279 142h24v74h-24"],
  round: ["M213 140q-26 39 0 78", "M283 140q26 39 0 78"],
  angle: ["M223 147 186 179l37 30", "M273 147l37 32-37 30"],
  hash: ["M236 142l-12 74M272 142l-12 74", "M206 165h88M202 193h88"],
};

export default function PageHero({ tag, title, glyph = "angle", children }) {
  return (
    <section className="page-hero">
      <svg className="page-hero__disc" viewBox="158 93 175 175" aria-hidden="true">
        <circle cx="243" cy="182" r="85" className="mark__shade" />
        <circle cx="248" cy="178" r="84" className="mark__disc" />
        <g className="mark__lines page-hero__glyph">
          {glyphs[glyph].map((d) => <path key={d} d={d} pathLength="1" />)}
        </g>
      </svg>
      <div className="container page-hero__inner">
        <Tag>{tag}</Tag>
        <h1 className="display" data-reveal><Words text={title} /></h1>
        <p className="lede" data-reveal>{children}</p>
      </div>
    </section>
  );
}
