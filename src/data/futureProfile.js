// All content for page 05 (the "Futuristic" page, 2 layouts) lives here.
// Every image is a plain <img> — swap the file paths for your real files.
// Texts marked (placeholder) are filler to replace.
import standingImage from "../assets/Images/CONTRIBUTION/Standing.png";
import quoteImage from "../assets/Images/QUOTE/Quote.png";
import futureBanner1 from "../assets/Images/FUTURIS VISION/Banner 1.png";
import futureBanner2 from "../assets/Images/FUTURIS VISION/Banner 2.png";
import futureBanner3 from "../assets/Images/FUTURIS VISION/Banner 3.png";

export const future = {
  wordmark: "/images/bizcoonlogo.png",
  wordmarkAlt: "Bizcoon",
  watermark: "THE FUTURISTIC",
  name: "Mushir Shaikh",
  role: "Founder · Sky Media Services",
};

// ---- Layout 1: where we stand ----
export const stand = {
  eyebrow: "Current position",
  heading: ["Where We Stand", "Today"],
  text: "With more than a decade of entrepreneurial experience behind him, Mushir is preparing Sky Media Services for its next phase.",
  // TODO: the design note asks for verified details here — years in business,
  // product range, markets served and current capacity.
  portrait: standingImage,
  portraitAlt: "Mushir Shaikh",
};

// The centre card. Slides change on their own; the arrows move them by hand.
export const slides = [
  { image: futureBanner1, alt: "Futuristic vision - Banner 1" },
  { image: futureBanner2, alt: "Futuristic vision - Banner 2" },
  { image: futureBanner3, alt: "Futuristic vision - Banner 3" },
];
export const SLIDE_INTERVAL_MS = 4500;

// The list on the right. Clicking a row opens its panel underneath;
// clicking the open row again closes it. Each panel has three flip cards.
export const topics = [
  {
    label: "Future Ambition",
    value: "Build the Future",
    heading: "Building a Stronger Business",
    text: "Mushir aims to grow Sky Media Services steadily while continuing to strengthen its existing print advertising work.",
  },
  {
    label: "Growth Areas",
    value: "Growth Areas",
    heading: "Strengthening Operations & Reach",
    text: "The next step is to develop operational support for design, release orders and publication coordination.",
    cards: [
      { title: ["Design", "Support"], text: "Develop support for advertisement design and campaign preparation." },
      { title: ["Release", "Orders"], text: "Strengthen release-order coordination across publications." },
      { title: ["Publication", "Coordination"], text: "Create more operational capacity for client meetings and business development." },
    ],
  },
  {
    label: "Next Generation",
    value: "Beyond One Generation",
    heading: "Bringing New Perspective Into the Business",
    text: "His son, a graduate currently gaining experience as a journalist, is expected to gradually become part of the business.",
    cards: [
      { title: ["Journalism", "Experience"], text: "Gain practical understanding of the media industry." },
      { title: ["Video", "Editing"], text: "Build capabilities in video editing and digital formats." },
      { title: ["Marketing", "Growth"], text: "Develop experience for a larger role in the business." },
    ],
  },
  {
    label: "Industry future",
    value: "Looking Ahead",
    heading: "Moving Alongside Digital Media",
    text: "Mushir recognises the growing place of social media and digital platforms and aims to expand into digital advertising.",
    cards: [
      { title: ["Print", "Media"], text: "Continue strengthening existing newspaper advertising work." },
      { title: ["Digital", "Advertising"], text: "Explore social media and digital opportunities." },
      { title: ["Steady", "Growth"], text: "Balance expansion with sustainable, dependable service." },
    ],
  },
];

// ---- Layout 2: quote ----
export const quote = {
  eyebrow: "Founder's Philosophy",
  text: ["Hard work brings you", "forward; honesty builds trust."],
  by: "Mushir Shaikh · Founder",
  portrait: quoteImage,
  portraitAlt: "Mushir Shaikh, Founder",
};
