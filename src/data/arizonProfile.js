// All content for page 02 (the Arizon business page, 4 layouts) lives here.
// Every image is a plain <img> — swap the file paths for your real files.
// Texts/years/titles marked (placeholder) are filler to replace.
import logoSrc from "../assets/LOGO.png";
import industryImage from "../assets/Images/BUSINESS/Industry.png";
import advertisingServiceImage from "../assets/Images/BUSINESS/Business Ecosystem - Advertising service.png";
import clientImage from "../assets/Images/BUSINESS/Business Ecosystem - Client.png";
import mediaImage from "../assets/Images/BUSINESS/Business Ecosystem - Media.png";

export const arizon = {
  wordmark: "/images/bizcoonlogo.png",
  wordmarkAlt: "Sky Media Services",
  logo: logoSrc,
  logoAlt: "Sky Media Services",
  eyebrow: "Industry · Advertising · Print Media",
  watermark: "THE BUSINESS",
};

// ---- Layout 1: intro ----
export const intro = {
  name: "Mushir Shaikh",
  line: "established Sky Media Services in 2025",
  photo: industryImage,
  photoAlt: "Mushir Shaikh",
  cta: "Business At Glance",
};

// ---- Layout 2: Arizon hero ----
export const hero = {
  text: "Sky Media Services is a print media advertising firm carrying forward an entrepreneurial journey that began in 2012. It helps businesses and individuals place advertisements across regional, state and national newspaper publications.",
  contacts: [
    { type: "mail", label: "skymediaservices2025@gmail.com", href: "mailto:skymediaservices2025@gmail.com" },
    { type: "phone", label: "74359 66965", href: "tel:+917435966965" },
    { type: "place", label: "Ashram Road, Ahmedabad" },
  ],
};

// ---- Layout 3: map + numbers + vision / mission / ecosystem ----
// Coordinates are in the 612x672 map space (the map view also reaches 150 units to the left).
// `pin`    = where the marker sits on the state.
// `box`    = the name + paragraph label (x, y = top-left, w = width).
// `leader` = the line from the pin to the label.
// `align`  = text alignment inside the label.
export const presence = [
  {
    state: "Rajasthan",
    shade: "#9a5530",
    pin: [119, 253],
    box: { x: -146, y: 84, w: 230 },
    leader: [[119, 253], [98, 190], [90, 96]],
    align: "right",
    text: "Publication reach through Raj Express and Pratahkal.",
  },
  {
    state: "Gujarat",
    shade: "#c07a48",
    pin: [75, 333],
    box: { x: -146, y: 430, w: 214 },
    leader: [[75, 333], [66, 402], [74, 440]],
    align: "right",
    text: "Gujarat network including Gujarat Samachar, Sandesh and Divya Bhaskar.",
  },
];
export const DEFAULT_PRESENCE = "Gujarat";

export const stats = [
  { value: "2012", label: "BUSINESS JOURNEY" },
  { value: "2025", label: "INDEPENDENT FIRM" },
  { value: "", label: "REGIONAL · STATE · NATIONAL" },
  { value: "", label: "PRINT ADVERTISING" },
  { value: "", label: "FOUNDER-LED" },
  { value: "", label: "MEDIA PUBLICATIONS" },
];

export const vision = {
  title: "Our Vision",
  text: "To grow into a multi-platform advertising business that brings print media experience together with emerging digital opportunities.",
};
export const mission = {
  title: "Our Mission",
  text: "To make advertising simpler through dependable service, professional relationships and effective publication coordination.",
};

export const ecosystem = {
  title: "Our Business Ecosystem",
  items: [
    { label: "Clients", image: clientImage },
    { label: "Advertising Services", image: advertisingServiceImage },
    { label: "Media Publications", image: mediaImage },
  ],
};

// ---- Layout 4: timeline ----
export const story = {
  emblem: "/images/arizon/emblem.png",
  emblemAlt: "Arizon emblem",
  heading: ["The Business", "Journey"],
  headingAccent: "Sky Media Services",
  intro: "The business journey began in 2012 under Star Brother Advertising and evolved into Sky Media Services as an independent firm in 2025.",
  range: "2012–2025",
};

// Each milestone = one image circle on the curve. Clicking it fills the bottom-right panel:
// its year + title, and 3 red image circles (`points`). Clicking a red circle shows that point's text.
export const milestones = [
  ...[
    ["2012", "Star Brother Advertising", "The business began under the Star Brother Advertising name, with his brother as the authorised signatory."],
    ["2019", "Full-time Entrepreneurship", "After leaving his job at Mumbai Samachar, Mushir began focusing on the business full-time."],
    ["2025", "Sky Media Services", "He established Sky Media Services as an independent firm under his own business identity."],
  ].map(([year, title, text], i) => ({
    year, title,
    image: industryImage,
    imageAlt: title,
    points: [1, 2, 3].map((k) => ({
      image: `/images/arizon/timeline/m${i + 1}-${k}.jpg`,
      imageAlt: `${title}, moment ${k}`,
      text: k === 1 ? text : "Each new unit carried forward the experience, capabilities and relationships built in the years before.",
    })),
  })),
];
