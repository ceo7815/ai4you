import { Fragment } from "react";

/**
 * Word-by-word masked rise for headings. Server-rendered spans, so no layout shift and no JS needed
 * to read the text. Animates on `transform` only. Arabic stays intact: we split on spaces, never letters.
 */
export function Split({ text }: { text: string }) {
  const words = text.split(/\s+/).filter(Boolean);
  return (
    <>
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span className="p-w" style={{ ["--wi" as string]: i }}>
            <span className="p-wi">{word}</span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}
