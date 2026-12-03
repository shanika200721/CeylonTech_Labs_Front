import { Fragment } from "react";

// Heading text whose letters rise out of a mask one after another.
// Screen readers get the plain sentence; the letters are decoration.
export default function Words({ text }) {
  let n = 0;
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.split(" ").map((word, w) => (
          <Fragment key={w}>
            <span className="word">
              {[...word].map((ch, c) => (
                <span key={c} style={{ "--i": n++ }}>{ch}</span>
              ))}
            </span>{" "}
          </Fragment>
        ))}
      </span>
    </>
  );
}
