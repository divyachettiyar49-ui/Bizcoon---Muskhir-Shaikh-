import "../styles/StageIndicator.css";

// Right-edge dots that jump between a page's layouts ("stages").
// hideOnFirst: hide while the first layout is showing (page 02 starts with a button instead).
export default function StageIndicator({ stage, stages, labels = [], onSelect, hideOnFirst = false }) {
  const hidden = hideOnFirst && stage === 0;
  return (
    <nav
      className={`bizcoon-stage-dots${hidden ? " is-hidden" : ""}`}
      aria-label="Layouts"
      aria-hidden={hidden ? true : undefined}
    >
      {Array.from({ length: stages }, (_, i) => (
        <button
          key={i}
          type="button"
          tabIndex={hidden ? -1 : 0}
          className={`bizcoon-stage-btn${i === stage ? " is-active" : ""}`}
          aria-label={`${labels[i] ?? `Layout ${i + 1}`} (${i + 1} of ${stages})`}
          aria-current={i === stage ? "true" : undefined}
          onClick={() => onSelect(i)}
        >
          <span />
        </button>
      ))}
    </nav>
  );
}
