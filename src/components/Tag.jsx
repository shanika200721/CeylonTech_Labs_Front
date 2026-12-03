// Section label written between the logo's brackets. They slide apart on reveal.
export default function Tag({ children }) {
  return (
    <p className="tag" data-reveal>
      <span aria-hidden="true" className="tag__l">&lt;</span>
      <span className="tag__t">{children}</span>
      <span aria-hidden="true" className="tag__r">&gt;</span>
    </p>
  );
}
