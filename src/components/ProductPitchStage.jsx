import { brand, pitch } from "../data/productProfile";

export default function ProductPitchStage() {
  return (
    <div className="prod-pitch">
      <div className="prod-pitch-brand">
        <p className="prod-eyebrow">
          <span className="prod-eyebrow-line" aria-hidden="true" />
          {brand.eyebrow}
        </p>
        <img src={brand.logo} alt={brand.logoAlt} className="prod-logo" />
      </div>

      <div className="prod-duo">
        <h2 className="prod-duo-heading">
          <span>
            <strong>{pitch.headingBold1}</strong> <em>{pitch.headingLight}</em>
          </span>
          <strong>{pitch.headingBold2}</strong>
        </h2>

        <article className="prod-circle prod-problem">
          <h3>{pitch.problem.title}</h3>
          <p>{pitch.problem.text}</p>
        </article>

        <article className="prod-circle prod-solution">
          <h3>{pitch.solution.title}</h3>
          <p>{pitch.solution.text}</p>
        </article>
      </div>
    </div>
  );
}
