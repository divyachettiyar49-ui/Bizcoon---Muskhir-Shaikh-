import { useRef, useState } from "react";
import indiaMap from "../assets/indiaMapData";
import { presence } from "../data/arizonProfile";

// Mainland India (the island groups are left out of this compact view).
// The view reaches PAD_L units to the left so labels have room beside Rajasthan / Gujarat.
const MAP_W = 612;
const MAP_H = 672;
const PAD_L = 150;
const VIEW_W = MAP_W + PAD_L;
const ISLANDS = new Set(["an", "ld"]);

const byName = Object.fromEntries(presence.map((p) => [p.state, p]));
const pctX = (x) => ((x + PAD_L) / VIEW_W) * 100;
const pctY = (y) => (y / MAP_H) * 100;

export default function ArizonMap({ selected, onSelect }) {
  const wrapRef = useRef(null);
  const [tip, setTip] = useState(null);

  const showTip = (name, x, y) => {
    const box = wrapRef.current?.getBoundingClientRect();
    if (box) setTip({ name, x: x - box.left, y: y - box.top });
  };

  return (
    <div className="arizon-map" ref={wrapRef}>
      <svg
        className="arizon-map-svg"
        viewBox={`${-PAD_L} 0 ${VIEW_W} ${MAP_H}`}
        role="group"
        aria-label="Map of India showing Arizon's presence. Select a highlighted state."
      >
        {indiaMap.locations
          .filter((loc) => !ISLANDS.has(loc.id))
          .map((loc) => {
            const p = byName[loc.name];
            const isActive = loc.name === selected;
            return (
              <path
                key={loc.id}
                d={loc.path}
                className={`arizon-region${p ? " is-presence" : ""}${isActive ? " is-active" : ""}`}
                style={p ? { "--region-fill": p.shade } : undefined}
                {...(p
                  ? {
                      role: "button",
                      tabIndex: 0,
                      "aria-label": loc.name,
                      "aria-pressed": isActive,
                      onClick: () => onSelect(loc.name),
                      onKeyDown: (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          onSelect(loc.name);
                        }
                      },
                    }
                  : { "aria-hidden": true })}
                onPointerEnter={(e) => showTip(loc.name, e.clientX, e.clientY)}
                onPointerMove={(e) => showTip(loc.name, e.clientX, e.clientY)}
                onPointerLeave={() => setTip(null)}
              />
            );
          })}

        {presence.map((p) => (
          <g key={p.state} className={`arizon-callout${p.state === selected ? " is-active" : ""}`}>
            <polyline points={p.leader.map((pt) => pt.join(",")).join(" ")} className="arizon-leader" />
            <g transform={`translate(${p.pin[0]} ${p.pin[1]})`} className="arizon-pin" aria-hidden="true">
              <circle r="15" className="arizon-pin-bg" />
              <path
                d="M0,-8 C-4.4,-8 -7.2,-4.8 -7.2,-1.2 C-7.2,3.6 0,9 0,9 C0,9 7.2,3.6 7.2,-1.2 C7.2,-4.8 4.4,-8 0,-8 Z"
                className="arizon-pin-shape"
              />
              <circle cy="-1.6" r="2.6" className="arizon-pin-hole" />
            </g>
          </g>
        ))}
      </svg>

      {presence.map((p) => (
        <button
          key={p.state}
          type="button"
          className={`arizon-label${p.state === selected ? " is-active" : ""}`}
          style={{
            left: `${pctX(p.box.x)}%`,
            top: `${pctY(p.box.y)}%`,
            width: `${(p.box.w / VIEW_W) * 100}%`,
            textAlign: p.align,
          }}
          aria-pressed={p.state === selected}
          onClick={() => onSelect(p.state)}
        >
          <span className="arizon-label-name">{p.state}</span>
          <span className="arizon-label-text">{p.text}</span>
        </button>
      ))}

      {tip && (
        <div className="arizon-map-tip" style={{ left: tip.x, top: tip.y }} role="tooltip">
          {tip.name}
        </div>
      )}
    </div>
  );
}
