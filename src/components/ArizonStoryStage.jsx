import { useState } from "react";
import { Eyebrow } from "./ArizonHeroStage";
import { arizon, milestones, story } from "../data/arizonProfile";

const CURVE_W = 1000;
const CURVE_H = 500;
// A continuous, broad S-flow, split into smooth cubic segments.
const CURVE_SEGMENTS = [
  [[0, 480], [100, 400], [160, 250], [300, 260]],
  [[300, 260], [370, 270], [430, 360], [500, 340]],
  [[500, 340], [570, 330], [580, 40], [650, 40]],
  [[650, 40], [730, 40], [780, 235], [850, 185]],
  [[850, 185], [920, 130], [950, -55], [1000, -35]],
];

const CURVE_PATH = CURVE_SEGMENTS.map(([p0, p1, p2, p3], i) =>
  `${i === 0 ? `M${p0[0]},${p0[1]}` : ""} C${p1[0]},${p1[1]} ${p2[0]},${p2[1]} ${p3[0]},${p3[1]}`
).join(" ");

const pointOnSegment = (segmentIndex, t) => {
  const [p0, p1, p2, p3] = CURVE_SEGMENTS[segmentIndex];
  const u = 1 - t;
  const blend = (axis) => u ** 3 * p0[axis]
    + 3 * u ** 2 * t * p1[axis]
    + 3 * u * t ** 2 * p2[axis]
    + t ** 3 * p3[axis];
  return [blend(0), blend(1)];
};

// Sample by curve length so the milestone centers are evenly spaced along the flow.
const CURVE_SAMPLES = CURVE_SEGMENTS.flatMap((_, segmentIndex) =>
  Array.from({ length: 101 }, (_, i) => ({
    point: pointOnSegment(segmentIndex, i / 100),
    segmentIndex,
  })).filter((_, i) => segmentIndex === 0 || i > 0)
);
const CURVE_LENGTHS = CURVE_SAMPLES.reduce((lengths, sample, i) => {
  if (i === 0) return [0];
  const [x0, y0] = CURVE_SAMPLES[i - 1].point;
  const [x1, y1] = sample.point;
  return [...lengths, lengths[i - 1] + Math.hypot(x1 - x0, y1 - y0)];
}, []);
const TOTAL_CURVE_LENGTH = CURVE_LENGTHS.at(-1);

const pointAtCurveLength = (target) => {
  const i = CURVE_LENGTHS.findIndex((length) => length >= target);
  if (i <= 0) return CURVE_SAMPLES[0].point;
  const from = CURVE_LENGTHS[i - 1];
  const span = CURVE_LENGTHS[i] - from;
  const ratio = span ? (target - from) / span : 0;
  const [x0, y0] = CURVE_SAMPLES[i - 1].point;
  const [x1, y1] = CURVE_SAMPLES[i].point;
  return [x0 + (x1 - x0) * ratio, y0 + (y1 - y0) * ratio];
};

const SPOTS = milestones.map((_, i) => {
  const distance = TOTAL_CURVE_LENGTH * (i + 1) / (milestones.length + 1);
  const [x, y] = pointAtCurveLength(distance);
  return [x / CURVE_W, y / CURVE_H];
});
const TIMELINE_WIDTH = `${Math.max(100, milestones.length * (100 / 7))}%`;

export default function ArizonStoryStage() {
  const [index, setIndex] = useState(null);
  const [pointIndex, setPointIndex] = useState(0);
  const milestone = index === null ? null : milestones[index];
  const point = milestone?.points[pointIndex] ?? milestone?.points[0];
  const visiblePoints = milestone?.points.slice(0, 3) ?? [];

  const selectMilestone = (i) => {
    setIndex(i);
    setPointIndex(0);
  };

  const syncMilestoneToScroll = (event) => {
    const timeline = event.currentTarget;
    const maxScroll = timeline.scrollWidth - timeline.clientWidth;
    if (maxScroll <= 1 || milestones.length <= 7) return;
    const progress = timeline.scrollLeft / maxScroll;
    const current = Math.round(progress * (milestones.length - 1));
    if (current !== index) selectMilestone(current);
  };

  return (
    <div className="arizon-story">
      <div className="arizon-story-head">
        <Eyebrow>{arizon.eyebrow}</Eyebrow>
        <img src={arizon.logo} alt={arizon.logoAlt} className="arizon-logo arizon-logo-md" />
        <h2 className="arizon-story-heading" aria-label={`${story.heading.join(" ")} ${story.headingAccent} ${story.range}`}>
          {story.heading.map((line) => (
            <span key={line}>{line}</span>
          ))}
          <span className="arizon-story-accent">{story.headingAccent}</span>
          <span className="arizon-story-range">{story.range}</span>
        </h2>
      </div>

      <div className="arizon-timeline" onScroll={syncMilestoneToScroll}>
        <div className="arizon-timeline-track" style={{ width: TIMELINE_WIDTH }}>
          <svg
            className="arizon-curve"
            viewBox={`0 0 ${CURVE_W} ${CURVE_H}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d={CURVE_PATH} />
          </svg>

          <ol className="arizon-milestones">
            {milestones.map((m, i) => {
              const [x, y] = SPOTS[i] ?? [0.04 + 0.92 * i / (milestones.length - 1), 0.5];
              return (
                <li
                  key={m.year + m.title}
                  className="arizon-milestone"
                  style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
                >
                  <button
                    type="button"
                    className={`arizon-circle${i === index ? " is-active" : ""}`}
                    aria-label={`${m.year} — ${m.title}`}
                    aria-pressed={i === index}
                    onClick={() => selectMilestone(i)}
                  >
                    <img src={m.image} alt={m.imageAlt} />
                  </button>
                  <span className="arizon-circle-year">{m.year}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>

      <div className={`arizon-panel${milestone ? "" : " is-intro"}`}>
        {milestone && (
          <div className="arizon-panel-dots" role="group" aria-label={`${milestone.title} moments`}>
            {visiblePoints.map((p, i) => (
              <button
                key={`${milestone.year}-${i}`}
                type="button"
                className={`arizon-panel-dot${i === pointIndex ? " is-active" : ""}`}
                aria-label={`${milestone.title}, moment ${i + 1}`}
                aria-pressed={i === pointIndex}
                onClick={() => setPointIndex(i)}
              >
                <img src={p.image} alt={p.imageAlt} />
              </button>
            ))}
          </div>
        )}

        <div className="arizon-panel-body arizon-fade" key={milestone ? `${index}-${pointIndex}` : "journey-intro"} aria-live="polite">
          {milestone ? (
            <>
              <p className="arizon-panel-year">{milestone.year}</p>
              <h3 className="arizon-panel-title">{milestone.title}</h3>
              <p className="arizon-panel-text">{point.text}</p>
            </>
          ) : (
            <>
              <h3 className="arizon-panel-title">{story.heading.join(" ")} {story.headingAccent}</h3>
              <p className="arizon-panel-text">{story.intro}</p>
            </>
          )}
        </div>
      </div>

      <img src={story.emblem} alt={story.emblemAlt} className="arizon-emblem" />
    </div>
  );
}
