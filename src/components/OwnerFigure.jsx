export default function OwnerFigure({ owner, points, activeId, onSelect }) {
  return (
    <div className="owner-figure">
      <span className="owner-figure-disc" aria-hidden="true" />
      <span className="owner-figure-ring" aria-hidden="true" />
      <img src={owner.portrait} alt={owner.portraitAlt} className="owner-portrait" />
      <span className="owner-caption">{owner.caption}</span>

      <div role="group" aria-label="Founder profile sections">
        {points.map((p) => (
          <button
            key={p.id}
            type="button"
            className={`owner-point${p.id === activeId ? " is-active" : ""}`}
            style={{ left: `${p.pos.x}%`, top: `${p.pos.y}%` }}
            aria-label={`Section ${p.id}`}
            aria-pressed={p.id === activeId}
            onClick={() => onSelect(p.id)}
          >
            {String(p.id).padStart(2, "0")}
            <span className={`owner-point-hint is-point-${p.id}`} aria-hidden="true">
              Click Me
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
