import { useState } from "react";
import ImpactRing from "./ImpactRing";
import StateShape from "./StateShape";
import { contributions, impact } from "../data/impactProfile";
import "../styles/ImpactSection.css";

// Page 04. One layout: the ring's segments switch what the centre shows.
export default function ImpactSection() {
  const [activeId, setActiveId] = useState(contributions[0].id);

  return (
    <section className="imp-section" aria-label="Impact beyond business">
      <img src={impact.wordmark} alt={impact.wordmarkAlt} className="imp-wordmark" />
      <div className="imp-watermark" aria-hidden="true">
        {impact.watermark}
      </div>

      <div className="imp-portrait">
        <img src={impact.portrait} alt={impact.portraitAlt} />
      </div>

      <div className="imp-text">
        <div className="imp-state">
          <StateShape className="imp-state-map" />
          <div className="imp-state-label">
            <span className="imp-state-name">{impact.state}</span>
            <img src={impact.stateLogo} alt={impact.stateLogoAlt} className="imp-state-logo" />
            <strong className="imp-state-person">{impact.name}</strong>
          </div>
        </div>

        <div className="imp-copy">
          <h2 className="imp-heading">
            {impact.heading.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h2>
          <p className="imp-lead">{impact.text}</p>
        </div>
      </div>

      <div className="imp-ring-col">
        <ImpactRing items={contributions} activeId={activeId} onSelect={setActiveId}>
          <img src={impact.campaign} alt={impact.campaignAlt} className="imp-campaign" />
        </ImpactRing>
      </div>
    </section>
  );
}
