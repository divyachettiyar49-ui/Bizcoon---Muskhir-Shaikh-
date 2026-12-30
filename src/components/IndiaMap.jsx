import { useRef, useState } from "react";
import indiaMap from "../assets/indiaMapData";
import "../styles/IndiaMap.css";

export default function IndiaMap({ selectedState, onStateSelect }) {
  const wrapRef = useRef(null);
  const [tip, setTip] = useState(null); // { name, x, y }

  const placeTip = (name, clientX, clientY) => {
    const box = wrapRef.current?.getBoundingClientRect();
    if (!box) return;
    setTip({ name, x: clientX - box.left, y: clientY - box.top });
  };

  const handlePointer = (e, name) => placeTip(name, e.clientX, e.clientY);

  const handleFocus = (e, name) => {
    const r = e.currentTarget.getBoundingClientRect();
    placeTip(name, r.left + r.width / 2, r.top + r.height / 2);
  };

  const handleKeyDown = (e, name) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onStateSelect(name);
    }
  };

  const selected = indiaMap.locations.find((l) => l.name === selectedState);

  return (
    <div className="india-map-wrap" ref={wrapRef}>
      <svg
        className="india-map-svg"
        viewBox={indiaMap.viewBox}
        role="group"
        aria-label="Interactive map of India. Select a state or union territory."
        preserveAspectRatio="xMidYMid meet"
      >
        {indiaMap.locations.map((loc) => (
          <path
            key={loc.id}
            id={`india-map-${loc.id}`}
            d={loc.path}
            className={`india-map-region${
              loc.name === selectedState ? " is-active" : ""
            }`}
            role="button"
            tabIndex={0}
            aria-label={loc.name}
            aria-pressed={loc.name === selectedState}
            onClick={() => onStateSelect(loc.name)}
            onKeyDown={(e) => handleKeyDown(e, loc.name)}
            onPointerEnter={(e) => handlePointer(e, loc.name)}
            onPointerMove={(e) => handlePointer(e, loc.name)}
            onPointerLeave={() => setTip(null)}
            onFocus={(e) => handleFocus(e, loc.name)}
            onBlur={() => setTip(null)}
          />
        ))}

        {/* Active region redrawn on top so its full outline is never hidden
            by neighbouring borders. Purely visual: clicks pass through. */}
        {selected && (
          <path d={selected.path} className="india-map-active-overlay" aria-hidden="true" />
        )}
      </svg>

      {tip && (
        <div
          className="india-map-tooltip"
          style={{ left: tip.x, top: tip.y }}
          role="tooltip"
        >
          {tip.name}
        </div>
      )}
    </div>
  );
}
