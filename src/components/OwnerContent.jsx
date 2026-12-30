import { useState } from "react";

function Eyebrow({ children }) {
  return (
    <p className="owner-eyebrow">
      <span className="owner-eyebrow-line" aria-hidden="true" />
      {children}
    </p>
  );
}

function Heading({ lines }) {
  return (
    <h2 className="owner-heading" aria-label={lines.join(" ")}>
      {lines.map((line) => (
        <span className="owner-heading-line" key={line}>
          {line}
        </span>
      ))}
    </h2>
  );
}

function BackLink({ label, onBack }) {
  return (
    <button type="button" className="owner-back" onClick={onBack}>
      {label}
    </button>
  );
}

// Layout 1 (points 01 and 03)
function StoryPanel({ owner, point }) {
  return (
    <div className="owner-panel">
      <Eyebrow>{owner.eyebrow}</Eyebrow>
      <Heading lines={point.heading} />
      <p className="owner-text">{point.text}</p>
      <img
        src={point.image}
        alt={point.imageAlt}
        className={`owner-media-img owner-media-block${point.id === 1 ? " owner-media-first" : ""}`}
      />
      <Eyebrow>{point.tags}</Eyebrow>
    </div>
  );
}

// Layout 2 (point 02): small circles swap the paragraph, caption and banner image
function RecognitionPanel({ owner, point, onBack }) {
  const [index, setIndex] = useState(0);
  const item = point.items[index];

  return (
    <div className="owner-panel">
      <Eyebrow>{owner.eyebrow}</Eyebrow>
      <Heading lines={point.heading} />
      <p className="owner-text owner-fade" key={`t-${index}`}>
        {item.text}
      </p>

      <div className="owner-recog">
        <figure className="owner-banner owner-media-block">
          <img
            key={item.image}
            src={item.image}
            alt={item.imageAlt}
            className="owner-media-img owner-fade"
          />
          <figcaption className="owner-label">{item.label}</figcaption>
        </figure>

        <div className="owner-thumbs" role="group" aria-label="Recognition moments">
          {point.items.map((it, i) => (
            <button
              key={it.thumb}
              type="button"
              className={`owner-thumb${i === index ? " is-active" : ""}`}
              aria-label={it.label}
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
            >
              <img src={it.thumb} alt="" />
            </button>
          ))}
        </div>
      </div>

      <Eyebrow>{point.tags}</Eyebrow>
      <BackLink label={owner.backLabel} onBack={onBack} />
    </div>
  );
}

// Layout 3 (point 04): dots on the vertical line at the right swap heading, text and image
function JourneyPanel({ owner, point, onBack }) {
  const [index, setIndex] = useState(0);
  const step = point.steps[index];

  return (
    <div className="owner-journey">
      <div className="owner-panel">
        <Eyebrow>{owner.eyebrow}</Eyebrow>
        <div className="owner-fade" key={`h-${index}`}>
          <Heading lines={step.heading} />
          <p className="owner-text">{step.text}</p>
        </div>

        <figure className="owner-banner owner-media-block">
          <img
            key={step.image}
            src={step.image}
            alt={step.imageAlt}
            className="owner-media-img owner-fade"
          />
          <figcaption className="owner-label">{step.label}</figcaption>
        </figure>

        <Eyebrow>{point.tags}</Eyebrow>
        <BackLink label={owner.backLabel} onBack={onBack} />
      </div>

      <div className="owner-timeline" role="group" aria-label="Founder journey steps">
        {point.steps.map((s, i) => (
          <button
            key={s.image}
            type="button"
            className={`owner-dot${i === index ? " is-active" : ""}`}
            aria-label={`Step ${i + 1}: ${s.imageAlt}`}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            <span />
          </button>
        ))}
      </div>
    </div>
  );
}

export default function OwnerContent({ owner, point, onBack }) {
  // `key` remounts the panel when the point changes, which also resets its inner selection.
  return (
    <div className="owner-content owner-fade" key={point.id}>
      {point.layout === "recognition" && (
        <RecognitionPanel owner={owner} point={point} onBack={onBack} />
      )}
      {point.layout === "journey" && (
        <JourneyPanel owner={owner} point={point} onBack={onBack} />
      )}
      {point.layout === "story" && <StoryPanel owner={owner} point={point} />}
    </div>
  );
}
