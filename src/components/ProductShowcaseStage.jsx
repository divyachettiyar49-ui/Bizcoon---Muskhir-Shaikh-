import { useState } from "react";
import { products, productsUi } from "../data/productProfile";

// Positions of the small circles around the ring (clockwise from the top).
const RING_RADIUS = 41; // % of the ring box
const ringPosition = (i, n) => {
  const angle = (-90 + (360 / n) * i) * (Math.PI / 180);
  return {
    left: `${50 + RING_RADIUS * Math.cos(angle)}%`,
    top: `${50 + RING_RADIUS * Math.sin(angle)}%`,
  };
};

export default function ProductShowcaseStage() {
  const [productIndex, setProductIndex] = useState(0);
  const [itemIndex, setItemIndex] = useState(null); // null = show the product itself

  const product = products[productIndex];
  const item = itemIndex === null ? null : product.items[itemIndex];

  // What the right-hand content shows: the product, or the selected item replacing it.
  const view = item ?? {
    name: product.name,
    code: product.code,
    text: product.text,
    banner: product.banner,
    bannerAlt: product.bannerAlt,
    bannerLabel: product.bannerLabel,
  };

  const selectProduct = (i) => {
    setProductIndex(i);
    setItemIndex(null);
  };

  const counter = `${String(productIndex + 1).padStart(2, "0")}/${String(products.length).padStart(2, "0")}`;

  return (
    <div className="prod-showcase">
      {/* ---- Left: ring of products ---- */}
      <div className="prod-left">
        <h2 className="prod-left-title prod-fade" key={`t-${productIndex}`}>
          {product.name}
        </h2>

        <div className="prod-ring" role="group" aria-label="Products">
          <span className="prod-ring-outer" aria-hidden="true" />
          <span className="prod-ring-inner" aria-hidden="true" />
          <img
            key={product.image}
            src={product.image}
            alt={product.imageAlt}
            className="prod-ring-center prod-opacity"
          />
          {products.map((p, i) => (
            <button
              key={p.thumb}
              type="button"
              className={`prod-ring-dot${i === productIndex ? " is-active" : ""}`}
              style={ringPosition(i, products.length)}
              aria-label={p.name}
              aria-pressed={i === productIndex}
              onClick={() => selectProduct(i)}
            >
              <img src={p.thumb} alt="" />
            </button>
          ))}
        </div>
      </div>

      {/* ---- Right: details + item circles ---- */}
      <div className="prod-right">
        <div className="prod-details">
          <p className="prod-eyebrow">
            <span className="prod-eyebrow-line" aria-hidden="true" />
            {productsUi.eyebrow} · <span className="prod-counter">{counter}</span>
          </p>

          <div className="prod-fade" key={`c-${productIndex}-${itemIndex}`} aria-live="polite">
            <h2 className="prod-name">{view.name}</h2>
            <p className="prod-code">{view.code}</p>
            <p className="prod-text">{view.text}</p>

            <figure className="prod-banner">
              <img src={view.banner} alt={view.bannerAlt} />
              <figcaption>{view.bannerLabel}</figcaption>
            </figure>
          </div>

          <div className="prod-foot">
            <img src={productsUi.certificate} alt={productsUi.certificateAlt} className="prod-cert" />
            <a
              className="prod-ads"
              href={product.adsUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => product.adsUrl === "#" && e.preventDefault()}
            >
              {productsUi.adsLabel}
              <svg viewBox="0 0 40 12" aria-hidden="true">
                <path d="M0 6 H38 M32 1 L38 6 L32 11" />
              </svg>
            </a>
          </div>
        </div>

        <ul className="prod-items" aria-label={`${product.name} items`}>
          {product.items.map((it, i) => (
            <li key={`${it.name}-${i}`}>
              <button
                type="button"
                className={`prod-item${i === itemIndex ? " is-active" : ""}`}
                aria-label={it.name}
                aria-pressed={i === itemIndex}
                onClick={() => setItemIndex(i === itemIndex ? null : i)}
              >
                <img src={it.thumb} alt={it.thumbAlt} />
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
