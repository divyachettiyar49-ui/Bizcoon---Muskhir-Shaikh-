import { intro } from "../data/arizonProfile";

// The blob outline is an SVG clip-path in 0-1 units, so it scales with the photo.
const BLOB_PATH =
  "M0.33,0 C0.43,0.01 0.54,0.02 0.60,0.08 C0.67,0.16 0.68,0.24 0.76,0.28 " +
  "C0.85,0.33 0.97,0.37 0.99,0.43 C1.01,0.49 0.95,0.54 0.92,0.60 " +
  "C0.89,0.66 0.91,0.72 0.86,0.80 C0.80,0.89 0.70,0.96 0.58,0.99 " +
  "C0.45,1.02 0.29,1.00 0.18,0.97 C0.08,0.94 0.02,0.85 0.01,0.75 " +
  "C-0.01,0.62 0.02,0.48 0.04,0.37 C0.07,0.23 0.13,0.10 0.23,0.04 " +
  "C0.27,0.01 0.30,0 0.33,0 Z";

export default function ArizonIntroStage({ onNext }) {
  return (
    <div className="arizon-intro">
      <svg width="0" height="0" aria-hidden="true" focusable="false" className="arizon-defs">
        <defs>
          <clipPath id="arizon-blob" clipPathUnits="objectBoundingBox">
            <path d={BLOB_PATH} />
          </clipPath>
        </defs>
      </svg>

      <div className="arizon-intro-text">
        <h2 className="arizon-intro-name">{intro.name}</h2>
        <span className="arizon-intro-rule" aria-hidden="true" />
        <p className="arizon-intro-line">{intro.line}</p>
      </div>

      <div className="arizon-intro-photo">
        <img src={intro.photo} alt={intro.photoAlt} className="arizon-blob-img" />
      </div>

      <button type="button" className="arizon-glance" onClick={onNext}>
        <span className="arizon-glance-label">{intro.cta}</span>
        <span className="arizon-glance-rule" aria-hidden="true" />
        <svg className="arizon-glance-ring" viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="16" />
          <circle cx="4.2" cy="20" r="2.6" className="arizon-glance-dot" />
        </svg>
      </button>
    </div>
  );
}
