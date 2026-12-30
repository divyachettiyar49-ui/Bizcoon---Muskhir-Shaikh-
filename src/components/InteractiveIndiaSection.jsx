import { useState } from "react";
import HeaderLogo from "./HeaderLogo";
import IndiaMap from "./IndiaMap";
import StateContent from "./StateContent";
import { DEFAULT_STATE } from "../data/stateContent";
import "../styles/InteractiveIndiaSection.css";

export default function InteractiveIndiaSection() {
  const [selectedState, setSelectedState] = useState(DEFAULT_STATE);

  const handleStateSelect = (stateName) => {
    setSelectedState(stateName);
  };

  return (
    <section className="bizcoon-section">
      <HeaderLogo />
      <div className="bizcoon-map-col">
        <IndiaMap selectedState={selectedState} onStateSelect={handleStateSelect} />
      </div>
      <div className="bizcoon-content-col">
        <StateContent stateName={selectedState} />
      </div>
    </section>
  );
}
