import { RotateCw } from "lucide-react";

// A small card that turns over on click, tap or Enter / Space.
// `title` is an array of lines so the front can break where the design does.
export default function FlipCard({ title, text, flipped, onToggle }) {
  return (
    <button
      type="button"
      className={`fut-flip${flipped ? " is-flipped" : ""}`}
      aria-pressed={flipped}
      aria-label={`${title.join(" ")}. ${flipped ? "Show title" : "Show details"}`}
      onClick={onToggle}
    >
      <span className="fut-flip-inner">
        <span className="fut-flip-face is-front" aria-hidden={flipped}>
          <span className="fut-flip-title">
            {title.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </span>
          <RotateCw className="fut-flip-hint" strokeWidth={1.6} aria-hidden="true" />
        </span>
        <span className="fut-flip-face is-back" aria-hidden={!flipped}>
          <span
            className="fut-flip-back-scroll"
            tabIndex={flipped ? 0 : -1}
            aria-label={`${title.join(" ")} details`}
          >
            <span className="fut-flip-text">{text}</span>
          </span>
        </span>
      </span>
    </button>
  );
}
