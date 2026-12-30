import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

// Slides change on their own while `playing` is true; the arrows move them by hand.
// Auto-play stops while the pointer or keyboard focus is inside, and when the
// person has asked their device to reduce motion.
export default function ImageCarousel({ slides, interval = 4500, playing = true }) {
  const [index, setIndex] = useState(0);
  const [held, setHeld] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const go = useCallback(
    (dir) => setIndex((i) => (i + dir + slides.length) % slides.length),
    [slides.length]
  );

  // Restarting on `index` means a manual click also resets the timer.
  useEffect(() => {
    if (!playing || held || reduced || slides.length < 2) return undefined;
    const id = setTimeout(() => go(1), interval);
    return () => clearTimeout(id);
  }, [index, playing, held, reduced, interval, go, slides.length]);

  return (
    <div
      className="fut-carousel"
      role="group"
      aria-roledescription="carousel"
      aria-label="Photos of the plant"
      onPointerEnter={() => setHeld(true)}
      onPointerLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <div className="fut-slides" aria-live="off">
        {slides.map((s, i) => (
          <img
            key={s.image}
            src={s.image}
            alt={s.alt}
            className={`fut-slide${i === index ? " is-current" : ""}`}
            aria-hidden={i === index ? undefined : true}
            draggable="false"
          />
        ))}
      </div>

      <button type="button" className="fut-arrow is-prev" aria-label="Previous photo" onClick={() => go(-1)}>
        <ChevronLeft strokeWidth={2} />
      </button>
      <button type="button" className="fut-arrow is-next" aria-label="Next photo" onClick={() => go(1)}>
        <ChevronRight strokeWidth={2} />
      </button>
    </div>
  );
}
