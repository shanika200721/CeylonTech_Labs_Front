// Vector trace of the round logo mark. Coordinates match the 500px logo file.
export const MARK_VIEWBOX = "158 93 175 175";
export const BRACKET_LEFT = "M223 147 186 179l37 30";
export const SLASH = "M258 146l-18 64";
export const BRACKET_RIGHT = "M273 147l37 32-37 30";

export default function BrandMark({ className = "" }) {
  return (
    <svg className={`mark ${className}`} viewBox={MARK_VIEWBOX} aria-hidden="true">
      <circle cx="243" cy="182" r="85" className="mark__shade" />
      <circle cx="248" cy="178" r="84" className="mark__disc" />
      <g className="mark__lines">
        <path className="mark__left" d={BRACKET_LEFT} />
        <path className="mark__slash" d={SLASH} />
        <path className="mark__right" d={BRACKET_RIGHT} />
      </g>
    </svg>
  );
}
