// Central place to customise the right-hand content.
//
// - `defaults` applies to every state.
// - `states` overrides any field for a specific state, keyed by the state NAME
//   exactly as it appears in src/assets/indiaMapData.js.
//
// The heading is built as:  "{headingLead}" <line break> "{headingTrail} {State}"
// e.g. "Let’s Get to Know" / "Our Gujarat"

export const DEFAULT_STATE = "Gujarat";

export const defaults = {
  headingLead: "Let’s Get to Know",
  headingTrail: "Our",
  brandLogo: "/images/bizcoonlogo.png",
  brandLogoAlt: "Sky Media Services — Mushir Shaikh",
  title:"Mushir Shaikh",
};

export const states = {
  Gujarat: {
    // Example of a state-specific override. Any field from `defaults` works here.
    // brandLogo: "/images/bizcoon-brand-logo-gujarat.png",
  },
  // Maharashtra: { headingTrail: "Our Beautiful" },
  // "Tamil Nadu": { brandLogo: "/images/tn-brand.png", brandLogoAlt: "Bizcoon Tamil Nadu" },
};

export function getStateContent(stateName) {
  const merged = { ...defaults, ...(states[stateName] || {}) };
  return {
    ...merged,
    stateName,
    lineOne: merged.headingLead,
    lineTwo: `${merged.headingTrail} ${stateName}`,
    fullHeading: `${merged.headingLead} ${merged.headingTrail} ${stateName}`,
  };
}
