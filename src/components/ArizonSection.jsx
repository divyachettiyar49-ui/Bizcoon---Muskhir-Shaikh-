import ArizonIntroStage from "./ArizonIntroStage";
import ArizonHeroStage from "./ArizonHeroStage";
import ArizonGlanceStage from "./ArizonGlanceStage";
import ArizonStoryStage from "./ArizonStoryStage";
import StageIndicator from "./StageIndicator";
import { arizon } from "../data/arizonProfile";
import "../styles/ArizonSection.css";

const STAGE_LABELS = ["Introduction", "Arizon", "Business at a glance", "Journey"];

// Page 02. Four layouts side by side; `stage` (0-3) is owned by <HorizontalPages>,
// so scrolling, arrow keys, swipes and the right-hand dots all move the same way.
export default function ArizonSection({ stage, stages, setStage }) {
  const stageViews = [
    <ArizonIntroStage key="intro" onNext={() => setStage(1)} />,
    <ArizonHeroStage key="hero" />,
    <ArizonGlanceStage key="glance" />,
    <ArizonStoryStage key="story" />,
  ];

  return (
    <section className={`arizon-section is-stage-${stage}`} aria-label="Arizon business">
      <img src={arizon.wordmark} alt={arizon.wordmarkAlt} className="arizon-wordmark" />
      <div className="arizon-watermark" aria-hidden="true">
        {arizon.watermark}
      </div>

      <div className="arizon-stages" style={{ transform: `translateX(${-stage * 100}%)` }}>
        {stageViews.map((view, i) => (
          <div
            className="arizon-stage"
            key={view.key}
            inert={i !== stage ? true : undefined}
            aria-hidden={i !== stage ? true : undefined}
          >
            {view}
          </div>
        ))}
      </div>

      <StageIndicator
        stage={stage}
        stages={stages}
        labels={STAGE_LABELS}
        onSelect={setStage}
        hideOnFirst
      />
    </section>
  );
}
