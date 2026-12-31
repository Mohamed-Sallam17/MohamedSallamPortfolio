import { WORDMARK, WORDMARK_VIEWBOX } from "./wordmark";

export function Wordmark({ className }: { className?: string }) {
  return (
    <svg className={"wordmark " + (className ?? "")} viewBox={WORDMARK_VIEWBOX} fill="currentColor" aria-hidden="true">
      {WORDMARK.map((d, i) => <path key={i} d={d} style={{ "--i": i } as React.CSSProperties} />)}
    </svg>
  );
}
