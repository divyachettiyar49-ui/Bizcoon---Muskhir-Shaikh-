import ProductPitchStage from "./ProductPitchStage";
import ProductShowcaseStage from "./ProductShowcaseStage";
import StageIndicator from "./StageIndicator";
import "../styles/ProductSection.css";

const STAGE_LABELS = ["Problem and solution", "Products"];

// Page 03. Two layouts side by side; `stage` is owned by <HorizontalPages>,
// so scrolling, arrow keys, swipes and the right-hand dots all move the same way.
export default function ProductSection({ stage, stages, setStage }) {
  const views = [
    <ProductPitchStage key="pitch" />,
    <ProductShowcaseStage key="showcase" />,
  ];

  return (
    <section className={`prod-section is-stage-${stage}`} aria-label="Products">
      <img src="/images/bizcoonlogo.png" alt="Bizcoon" className="prod-wordmark" />
      <div className="prod-watermark" aria-hidden="true">
        THE PRODUCT
      </div>

      <div className="prod-stages" style={{ transform: `translateX(${-stage * 100}%)` }}>
        {views.map((view, i) => (
          <div
            className="prod-stage"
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
