// items: [{ id, label, index (position in the page track), number (1-based label) }]
// The buttons are hidden while the un-numbered start page is on screen.
export default function PageNav({ items, active, onSelect }) {
  const visible = items.some((item) => item.index === active);

  return (
    <nav
      className={`bizcoon-page-nav${visible ? "" : " is-hidden"}`}
      aria-label="Pages"
      aria-hidden={!visible}
    >
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          tabIndex={visible ? 0 : -1}
          className={`bizcoon-page-nav-btn${item.index === active ? " is-active" : ""}`}
          aria-label={`Go to page ${item.number}: ${item.label}`}
          aria-current={item.index === active ? "page" : undefined}
          onClick={() => onSelect(item.index)}
        >
          {String(item.number).padStart(2, "0")}
        </button>
      ))}
    </nav>
  );
}
