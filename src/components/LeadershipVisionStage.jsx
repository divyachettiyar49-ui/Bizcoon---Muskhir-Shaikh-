import { useState } from "react";
import { vision } from "../data/leadershipProfile";

// Layout 1 of page 06: "The Thinking Behind the Vision".
// Each of the four small buttons under the text opens the articles page (layout 2)
// at its own story. Nothing else leads there.
export default function LeadershipVisionStage({ onOpen }) {
  const [active, setActive] = useState(0);

  return (
    <div className="ldr-vision">
      <div className="ldr-strip">
        <img src={vision.quoteMark} alt="" className="ldr-quote-mark" aria-hidden="true" />
        <img src={vision.portrait} alt={vision.portraitAlt} className="ldr-man" />
      </div>

      <figure className="ldr-statement">
        <blockquote>
          <p>
            {vision.statement.lead.map((line) => (
              <span key={line}>{line}</span>
            ))}
            <em>
              {vision.statement.accent.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </em>
          </p>
        </blockquote>
        <figcaption>{vision.author}</figcaption>
      </figure>

      <div className="ldr-copy">
        <p className="ldr-eyebrow">
          <span className="ldr-eyebrow-line" aria-hidden="true" />
          {vision.eyebrow}
        </p>
        <h2 className="ldr-heading">
          {vision.heading.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h2>

        {/* Every message sits in the same cell, so the block keeps the height of the
            longest one and nothing jumps when the buttons are used. */}
        <div className="ldr-msgs" aria-live="polite">
          {vision.messages.map((m, i) => (
            <div
              className={`ldr-msg${i === active ? " is-active" : ""}`}
              key={m.label}
              aria-hidden={i !== active ? true : undefined}
            >
              {m.paragraphs.map((p, j) => (
                <p key={j}>{p}</p>
              ))}
            </div>
          ))}
        </div>

        <div className="ldr-dashes" role="group" aria-label="Founder messages">
          {vision.messages.map((m, i) => (
            <button
              key={m.label}
              type="button"
              className={`ldr-dash${i === active ? " is-active" : ""}`}
              aria-label={`${m.label} (${i + 1} of ${vision.messages.length})`}
              aria-pressed={i === active}
              aria-haspopup="true"
              onClick={() => {
                setActive(i);
                onOpen?.(i);
              }}
            >
              <span className="ldr-dash-label">{m.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="ldr-bulb">
        <img src={vision.bulb} alt={vision.bulbAlt} />
      </div>
    </div>
  );
}
