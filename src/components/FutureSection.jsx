import FutureStandStage from "./FutureStandStage";
import FutureQuoteStage from "./FutureQuoteStage";
import StageIndicator from "./StageIndicator";
import { future } from "../data/futureProfile";
import "../styles/FutureSection.css";

const STAGE_LABELS = ["Where we stand", "Innovation vision"];

// Page 05. Two layouts side by side; `stage` (0-1) is owned by <HorizontalPages>,
// so scrolling, arrow keys, swipes and the right-hand dots all move the same way.
export default function FutureSection({ stage, stages, setStage, isActive }) {
  const views = [
    <FutureStandStage key="stand" isPlaying={isActive && stage === 0} />,
    <FutureQuoteStage key="quote" />,
  ];

  return (
    <section className={`fut-section is-stage-${stage}`} aria-label="The future">
      <img src={future.wordmark} alt={future.wordmarkAlt} className="fut-wordmark" />
      <div className="fut-watermark" aria-hidden="true">
        {future.watermark}
      </div>

      <div className="fut-stages" style={{ transform: `translateX(${-stage * 100}%)` }}>
        {views.map((view, i) => (
          <div
            className="fut-stage"
            key={view.key}
            inert={i !== stage ? true : undefined}
            aria-hidden={i !== stage ? true : undefined}
          >
            {view}
          </div>
        ))}
      </div>

      <StageIndicator stage={stage} stages={stages} labels={STAGE_LABELS} onSelect={setStage} />
    </section>
  );
}
