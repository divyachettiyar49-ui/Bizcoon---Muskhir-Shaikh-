import { closing } from "../data/leadershipProfile";
import "../styles/ClosingSection.css";

// The red closing screen after page 06. It has no number button (the 01..06 buttons hide here).
export default function ClosingSection() {
  return (
    <section className="close-section" aria-label="Closing">
      {/* Large, faint BIZCOON behind everything; the second O is the Bizcoon mark. */}
      <div className="close-wordmark" aria-hidden="true">
        <span>BIZCO</span>
        <img src={closing.mark} alt="" />
        <span>N</span>
      </div>

      <div className="close-message">
        <img src={closing.mark} alt={closing.markAlt} className="close-mark" />
        <p className="close-text">
          {closing.lines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
      </div>
    </section>
  );
}
