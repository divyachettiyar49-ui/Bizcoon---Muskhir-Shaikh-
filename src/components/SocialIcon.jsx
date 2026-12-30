// Small white glyphs for the "Let's Connect" circles. Drawn inline so they take the
// colour of the circle (`currentColor` = white, `--ldr-icon-bg` = the circle behind).
export default function SocialIcon({ id }) {
  const common = { viewBox: "0 0 24 24", "aria-hidden": "true", focusable: "false" };
  switch (id) {
    case "facebook":
      return (
        <svg {...common} fill="currentColor">
          <path d="M13.5 21v-8h2.7l.4-3.2h-3.1V7.8c0-.9.3-1.5 1.6-1.5h1.7V3.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v2.4H7.7V13h2.7v8h3.1Z" />
        </svg>
      );
    case "x":
      return (
        <svg {...common} fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "instagram":
      return (
        <svg {...common} fill="none" stroke="currentColor" strokeWidth="1.8">
          <rect x="4" y="4" width="16" height="16" rx="4.6" />
          <circle cx="12" cy="12" r="3.7" />
          <circle cx="16.9" cy="7.1" r="0.9" fill="currentColor" stroke="none" />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common}>
          <rect x="2.6" y="5.6" width="18.8" height="12.8" rx="4" fill="currentColor" />
          <path d="M10 9.3 15.2 12 10 14.7Z" fill="var(--ldr-icon-bg, #111)" />
        </svg>
      );
    default:
      return null;
  }
}
