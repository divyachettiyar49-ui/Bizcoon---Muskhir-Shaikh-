// The small red marks on the right edge. Click one to jump to that layout.
export default function StageDots({ stage, stages, labels = [], onSelect }) {
  return (
    <nav className="stage-dots" aria-label="Layouts">
      {Array.from({ length: stages }, (_, i) => (
        <button
          key={i}
          type="button"
          className={`stage-dots-btn${i === stage ? " is-active" : ""}`}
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
