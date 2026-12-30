import { getStateContent } from "../data/stateContent";

export default function StateContent({ stateName }) {
  const content = getStateContent(stateName);

  return (
    <div className="bizcoon-state-content" aria-live="polite">
      <h1 className="bizcoon-heading" aria-label={content.fullHeading}>
        <span className="bizcoon-heading-line">{content.lineOne}</span>
        <span className="bizcoon-heading-line">{content.lineTwo}</span>
      </h1>
      <img
        key={content.brandLogo}
        src={content.brandLogo}
        alt={content.brandLogoAlt}
        className="bizcoon-brand-logo"
      />
      <h1
        className="bizcoon-state-person"
      >
        Mushir Shaikh
      </h1>
    </div>
  );
}
