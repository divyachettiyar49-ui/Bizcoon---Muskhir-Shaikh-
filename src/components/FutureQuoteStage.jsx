import { quote } from "../data/futureProfile";

// Layout 2 of page 05: the founder's line, with his portrait cut into a "C" shape.
export default function FutureQuoteStage() {
  return (
    <div className="fut-quote">
      {/* The C shape, in a 0-1 box. The photo box is 185 : 327, so the arc is an
          ellipse in these units that comes out round on screen. */}
      <svg className="fut-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id="fut-c-shape" clipPathUnits="objectBoundingBox">
            <path d="M0,0 H1 V0.57 H0.43 V0.81 H0.82 V1 A0.82,0.43 0 0 1 0,0.57 Z" />
          </clipPath>
        </defs>
      </svg>

      <div className="fut-c">
        <img src={quote.portrait} alt={quote.portraitAlt} />
      </div>

      <figure className="fut-quote-body">
        <p className="fut-eyebrow">
          <span className="fut-eyebrow-line" aria-hidden="true" />
          {quote.eyebrow}
        </p>
        <blockquote className="fut-quote-text">
          {quote.text.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </blockquote>
        <figcaption className="fut-quote-by">
          <span className="fut-eyebrow-line" aria-hidden="true" />
          {quote.by}
        </figcaption>
      </figure>
    </div>
  );
}
