import { useCallback, useEffect, useRef, useState } from "react";
import PageNav from "./PageNav";
import "../styles/HorizontalPages.css";

// True when something between `target` and `boundary` can still scroll vertically
// in the wheel direction (mobile: tall layouts scroll before we change page / layout).
function canScrollVertically(target, dy, boundary) {
  let el = target;
  while (el && el !== boundary) {
    if (el.nodeType === 1) {
      const oy = getComputedStyle(el).overflowY;
      if ((oy === "auto" || oy === "scroll") && el.scrollHeight > el.clientHeight + 1) {
        if (dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
        if (dy < 0 && el.scrollTop > 0) return true;
      }
    }
    el = el.parentElement;
  }
  return false;
}

// Horizontal, full-screen "pages".
// A page may have several layouts ("stages", `stages: n`): scrolling, arrow keys, swipes
// and the page's own controls step through its stages first, then continue to the next page.
export default function HorizontalPages({ pages }) {
  const trackRef = useRef(null);
  const activeRef = useRef(0);
  const lockRef = useRef(false);
  const lastWheelRef = useRef(0);
  const [active, setActive] = useState(0);

  const stagesRef = useRef(pages.map(() => 0));
  const [stageList, setStageList] = useState(() => pages.map(() => 0));

  const setStage = useCallback((pageIndex, stage) => {
    stagesRef.current = stagesRef.current.map((s, i) => (i === pageIndex ? stage : s));
    setStageList(stagesRef.current);
  }, []);

  const stageCount = useCallback((i) => pages[i]?.stages ?? 1, [pages]);
  // `linkOnly: true` on a page = its extra layouts open only from the page's own buttons.
  // Scrolling / keys / swipes skip them (forward goes to the next page) and never land on them.
  const isLinkOnly = useCallback((i) => Boolean(pages[i]?.linkOnly), [pages]);

  const goTo = useCallback(
    (index, stage = 0) => {
      const el = trackRef.current;
      if (!el) return;
      const n = Math.max(0, Math.min(pages.length - 1, index));
      if (n !== activeRef.current) setStage(n, Math.max(0, Math.min(stageCount(n) - 1, stage)));
      el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
    },
    [pages.length, setStage, stageCount]
  );

  // dir: +1 forward / -1 back. Steps through the current page's stages, then changes page.
  const step = useCallback(
    (dir) => {
      const i = activeRef.current;
      const s = stagesRef.current[i];
      const count = stageCount(i);
      if (dir > 0 && !isLinkOnly(i) && s < count - 1) return setStage(i, s + 1);
      if (dir < 0 && s > 0) return setStage(i, s - 1);
      const next = i + dir;
      if (next < 0 || next >= pages.length) return;
      goTo(next, dir < 0 && !isLinkOnly(next) ? stageCount(next) - 1 : 0);
    },
    [goTo, isLinkOnly, pages.length, setStage, stageCount]
  );

  // Track which page is in view.
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const onScroll = () => {
      const i = Math.round(el.scrollLeft / el.clientWidth);
      activeRef.current = i;
      setActive(i);
    };
    const onResize = () =>
      el.scrollTo({ left: activeRef.current * el.clientWidth, behavior: "auto" });
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // Wheel / trackpad -> next / previous layout or page (one step per gesture).
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const unlockWhenQuiet = () => {
      if (performance.now() - lastWheelRef.current < 140) {
        setTimeout(unlockWhenQuiet, 140);
      } else {
        lockRef.current = false;
      }
    };

    const onWheel = (e) => {
      const horizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const delta = horizontal ? e.deltaX : e.deltaY;

      // On the Arizon journey, let wheel/trackpad input traverse overflow years
      // before the enclosing page advances to its next layout.
      const timeline = e.target.closest?.(".arizon-timeline");
      if (timeline && timeline.scrollWidth > timeline.clientWidth + 1) {
        const canScroll = delta > 0
          ? timeline.scrollLeft + timeline.clientWidth < timeline.scrollWidth - 1
          : timeline.scrollLeft > 1;
        if (canScroll) {
          e.preventDefault();
          timeline.scrollLeft += delta;
          lastWheelRef.current = performance.now();
          return;
        }
      }

      if (!horizontal && canScrollVertically(e.target, delta, el)) return;
      e.preventDefault();
      lastWheelRef.current = performance.now();
      if (lockRef.current || Math.abs(delta) < 4) return;
      lockRef.current = true;
      setTimeout(unlockWhenQuiet, 700);
      step(delta > 0 ? 1 : -1);
    };

    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [step]);

  // Touch swipes on multi-layout pages (single-layout pages keep native snap scrolling).
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    let start = null;

    const onStart = (e) => {
      const pageEl = e.target.closest?.(".bizcoon-page.has-stages");
      const t = e.touches[0];
      start = pageEl && t
        ? { x: t.clientX, y: t.clientY, timeline: e.target.closest?.(".arizon-timeline") }
        : null;
    };
    const onEnd = (e) => {
      if (!start) return;
      const t = e.changedTouches[0];
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      const timeline = start.timeline;
      start = null;
      if (Math.abs(dx) <= 48 || Math.abs(dx) <= Math.abs(dy) * 1.2) return;

      const direction = dx < 0 ? 1 : -1;
      if (timeline && timeline.scrollWidth > timeline.clientWidth + 1) {
        const canScroll = direction > 0
          ? timeline.scrollLeft + timeline.clientWidth < timeline.scrollWidth - 1
          : timeline.scrollLeft > 1;
        if (canScroll) {
          timeline.scrollLeft += -dx;
          return;
        }
      }
      step(direction);
    };

    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchend", onEnd);
    };
  }, [step]);

  // Arrow keys.
  useEffect(() => {
    const onKey = (e) => {
      const t = e.target;
      if (t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable)) return;
      if (e.key === "ArrowRight") {
        e.preventDefault();
        step(1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        step(-1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  // Only pages that are numbered appear in the 01..N buttons. A page with
  // `numbered: false` (the India map start screen) is reachable by scrolling only.
  const navItems = pages
    .map((page, index) => ({ page, index }))
    .filter(({ page }) => page.numbered !== false)
    .map(({ page, index }, n) => ({ id: page.id, label: page.label, index, number: n + 1 }));

  return (
    <div className="bizcoon-pages">
      <PageNav items={navItems} active={active} onSelect={(i) => goTo(i, 0)} />
      <div className="bizcoon-track" ref={trackRef}>
        {pages.map((page, i) => (
          <div
            className={`bizcoon-page${page.stages > 1 ? " has-stages" : ""}`}
            key={page.id}
            id={`page-${page.id}`}
          >
            {typeof page.element === "function"
              ? page.element({
                  stage: stageList[i],
                  stages: stageCount(i),
                  setStage: (s) => setStage(i, s),
                  isActive: i === active,
                })
              : page.element}
          </div>
        ))}
      </div>
    </div>
  );
}
