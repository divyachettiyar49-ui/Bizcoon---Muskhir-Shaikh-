import { useMemo } from "react";
import StateShape from "./StateShape";

// Ring geometry in a 0-1 box (so it scales with the ring). Angles are clockwise from 12 o'clock.
const OUTER = 0.5;
const INNER = 0.33;
const START = 250; // the ring starts at about 8 o'clock and leaves the lower left open
const SWEEP = 305;
const GAP = 2.6;

const pt = (r, deg) => {
  const a = (deg * Math.PI) / 180;
  return [0.5 + r * Math.sin(a), 0.5 - r * Math.cos(a)];
};
const f = (n) => n.toFixed(4);

function sector(a0, a1) {
  const [ox0, oy0] = pt(OUTER, a0);
  const [ox1, oy1] = pt(OUTER, a1);
  const [ix1, iy1] = pt(INNER, a1);
  const [ix0, iy0] = pt(INNER, a0);
  return (
    `M${f(ox0)},${f(oy0)} A${OUTER},${OUTER} 0 0 1 ${f(ox1)},${f(oy1)} ` +
    `L${f(ix1)},${f(iy1)} A${INNER},${INNER} 0 0 0 ${f(ix0)},${f(iy0)} Z`
  );
}

// items: [{ id, icon, title, text, detail, image, imageAlt }]
export default function ImpactRing({ items, activeId, onSelect, children }) {
  const step = SWEEP / items.length;
  const segments = useMemo(
    () =>
      items.map((_, i) => {
        const a0 = START + i * step + GAP / 2;
        const a1 = START + (i + 1) * step - GAP / 2;
        const mid = (a0 + a1) / 2;
        const [x, y] = pt(OUTER - 0.035, mid);
        return { d: sector(a0, a1), x: x * 100, y: y * 100 };
      }),
    [items, step]
  );
  const active = items.find((c) => c.id === activeId) ?? items[0];

  return (
    <div className="imp-ring">
      {/* Clip shapes for the photo segments (sized by each segment's own box) */}
      <svg className="imp-ring-defs" width="0" height="0" aria-hidden="true" focusable="false">
        <defs>
          {segments.map((s, i) => (
            <clipPath key={items[i].id} id={`imp-seg-${items[i].id}`} clipPathUnits="objectBoundingBox">
              <path d={s.d} />
            </clipPath>
          ))}
        </defs>
      </svg>

      <div className="imp-ring-photos" role="group" aria-label="How Arizon contributes">
        {items.map((c, i) => (
          <button
            key={c.id}
            type="button"
            className={`imp-seg${c.id === active.id ? " is-active" : ""}`}
            style={{ clipPath: `url(#imp-seg-${c.id})` }}
            aria-label={c.title}
            aria-pressed={c.id === active.id}
            onClick={() => onSelect(c.id)}
          >
            <img src={c.image} alt="" draggable="false" />
          </button>
        ))}
      </div>

      {items.map((c, i) => {
        return (
          <span
            key={c.id}
            className={`imp-seg-icon${c.id === active.id ? " is-active" : ""}`}
            style={{ left: `${segments[i].x}%`, top: `${segments[i].y}%` }}
            aria-hidden="true"
          >
            <img src={c.iconImage} alt="" draggable="false" />
          </span>
        );
      })}

      <div className="imp-ring-centre" aria-live="polite">
        <StateShape className="imp-centre-map" />
        <div className="imp-centre-body" key={active.id}>
          <span className="imp-centre-icon" aria-hidden="true">
            <img src={active.iconImage} alt="" draggable="false" />
          </span>
          <h3 className="imp-centre-title">{active.title}</h3>
          <p className="imp-centre-text">{active.text}</p>
          {active.detail && (
            <p className="imp-centre-detail">
              {active.detail.label} : {active.detail.value}
            </p>
          )}
        </div>
      </div>
      {children}
    </div>
  );
}
