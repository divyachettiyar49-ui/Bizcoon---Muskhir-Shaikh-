import { useState } from "react";
import ImageCarousel from "./ImageCarousel";
import FlipCard from "./FlipCard";
import { future, SLIDE_INTERVAL_MS, slides, stand, topics } from "../data/futureProfile";

// Layout 1 of page 05. Clicking a row of the list opens its panel (Layout 1 with the
// "next step" card); clicking the same row again closes it.
export default function FutureStandStage({ isPlaying }) {
  // Keep Future Ambition visible on first load so its panel and flip cards are
  // available without requiring the visitor to open a row first.
  const [openIndex, setOpenIndex] = useState(0);
  const [flipped, setFlipped] = useState(() => new Set());
  const open = openIndex === null ? null : topics[openIndex];

  const toggleRow = (i) => {
    setFlipped(new Set());
    setOpenIndex(i);
  };
  const toggleCard = (i) =>
    setFlipped((cur) => {
      const next = new Set(cur);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <div className="fut-stand">
      <div className="fut-lead">
        <div className="fut-person">
          <p className="fut-name">
            <span>{future.name}</span>
            <small>{future.role}</small>
          </p>
          <div className="fut-arch">
            <img src={stand.portrait} alt={stand.portraitAlt} />
          </div>
        </div>

        <div className="fut-copy">
          <p className="fut-eyebrow">
            <span className="fut-eyebrow-line" aria-hidden="true" />
            {stand.eyebrow}
          </p>
          <h2 className="fut-heading">
            {stand.heading.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <p className="fut-para">{stand.text}</p>
        </div>
      </div>

      <div className="fut-mid">
        <ImageCarousel slides={slides} interval={SLIDE_INTERVAL_MS} playing={isPlaying} />
      </div>

      <div className="fut-side">
        <ul className="fut-list">
          {topics.map((t, i) => (
            <li key={t.label}>
              <button
                type="button"
                className={`fut-row${openIndex === i ? " is-open" : ""}`}
                aria-expanded={openIndex === i}
                aria-controls="fut-panel"
                onClick={() => toggleRow(i)}
              >
                <span className="fut-row-label">{t.label}</span>
                <strong className="fut-row-value">{t.value}</strong>
              </button>
            </li>
          ))}
        </ul>

        <div className={`fut-panel-wrap${open ? " is-open" : ""}`}>
          <div className="fut-panel-clip">
            <section
              id="fut-panel"
              className="fut-panel"
              aria-label={open?.heading}
              inert={open ? undefined : true}
            >
              {open && (
                <div className="fut-panel-body" key={open.label}>
                  <h3 className="fut-panel-title">{open.heading}</h3>
                  <p className="fut-panel-text">{open.text}</p>
                  {open.cards?.length > 0 && (
                    <div className="fut-flips">
                      {open.cards.map((c, i) => (
                        <FlipCard
                          key={c.title.join(" ")}
                          title={c.title}
                          text={c.text}
                          flipped={flipped.has(i)}
                          onToggle={() => toggleCard(i)}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
