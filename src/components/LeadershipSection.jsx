import { useState } from "react";
import LeadershipVisionStage from "./LeadershipVisionStage";
import LeadershipStoriesStage from "./LeadershipStoriesStage";
import { leadership, stories } from "../data/leadershipProfile";
import "../styles/LeadershipSection.css";

// Page 06. Layout 1 is the thinking behind the vision; layout 2 is the articles page.
// Layout 2 opens ONLY when a dash button on layout 1 is clicked (the page is `linkOnly`
// in App.jsx), so scrolling forward from layout 1 goes straight to the closing screen.
// Scrolling / arrow keys / swipe back from layout 2 returns to layout 1.
export default function LeadershipSection({ stage, setStage }) {
  const [storyId, setStoryId] = useState(stories[0].id);

  const openStory = (index) => {
    setStoryId((stories[index] ?? stories[0]).id);
    setStage(1);
  };

  const views = [
    <LeadershipVisionStage key="vision" onOpen={openStory} />,
    <LeadershipStoriesStage key="stories" activeId={storyId} onChange={setStoryId} />,
  ];

  return (
    <section className={`ldr-section is-stage-${stage}`} aria-label="Leadership">
      <img src={leadership.wordmark} alt={leadership.wordmarkAlt} className="ldr-wordmark" />
      <div className="ldr-watermark" aria-hidden="true">
        {leadership.watermark}
      </div>

      <div className="ldr-stages" style={{ transform: `translateX(${-stage * 100}%)` }}>
        {views.map((view, i) => (
          <div
            className="ldr-stage"
            key={view.key}
            inert={i !== stage ? true : undefined}
            aria-hidden={i !== stage ? true : undefined}
          >
            {view}
          </div>
        ))}
      </div>
    </section>
  );
}
