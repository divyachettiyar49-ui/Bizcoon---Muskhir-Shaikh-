import { useState } from "react";
import OwnerFigure from "./OwnerFigure";
import OwnerContent from "./OwnerContent";
import { owner, points } from "../data/ownerProfile";
import "../styles/OwnerProfile.css";

export default function OwnerProfileSection() {
  const [activeId, setActiveId] = useState(1);
  const point = points.find((p) => p.id === activeId) ?? points[0];

  return (
    <section className="owner-section" aria-label="Owner profile">
      <img src={owner.wordmark} alt={owner.wordmarkAlt} className="owner-wordmark" />
      <div className="owner-watermark" aria-hidden="true">
        {owner.watermark}
      </div>

      <div className="owner-figure-col">
        <OwnerFigure owner={owner} points={points} activeId={activeId} onSelect={setActiveId} />
      </div>

      <div className="owner-content-col">
        <OwnerContent owner={owner} point={point} onBack={() => setActiveId(1)} />
      </div>
    </section>
  );
}
