import type { ElementType } from "react";

/** Headline whose words rise out of a mask when it scrolls into view. */
export function RevealText({ as: Tag = "h2", text, className = "", id }: { as?: ElementType; text: string; className?: string; id?: string }) {
  const words = text.split(" ");
  return (
    <Tag id={id} className={`reveal-words ${className}`}>
      {words.map((word, i) => (
        <span key={i}>
          <span className="w">
            <span style={{ "--wi": i } as React.CSSProperties}>{word}</span>
          </span>
          {i < words.length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}
