import { useLayoutEffect, useRef, useState } from "react";
import indiaMap from "../assets/indiaMapData";

// One state of the India map as a plain silhouette, cropped tight around its outline.
// Used as a soft backdrop (the Gujarat label and the centre of the ring on page 04).
export default function StateShape({ id = "gj", className }) {
  const pathRef = useRef(null);
  const [box, setBox] = useState(null);
  const loc = indiaMap.locations.find((l) => l.id === id);

  useLayoutEffect(() => {
    const b = pathRef.current?.getBBox();
    if (b) setBox(`${b.x} ${b.y} ${b.width} ${b.height}`);
  }, [id]);

  if (!loc) return null;
  return (
    <svg
      className={className}
      viewBox={box ?? indiaMap.viewBox}
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      focusable="false"
    >
      <path ref={pathRef} d={loc.path} />
    </svg>
  );
}
