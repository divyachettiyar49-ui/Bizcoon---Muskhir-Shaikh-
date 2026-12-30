// All content for page 04 (the "Impact beyond business" page) lives here.
// Every image is a plain <img> — swap the file paths for your real files.
// Texts marked (placeholder) are filler to replace.
import standingImage from "../assets/Images/CONTRIBUTION/Standing.png";

export const impact = {
  wordmark: "/images/bizcoonlogo.png",
  wordmarkAlt: "Bizcoon",
  watermark: "CONTRIBUTION",
  portrait: standingImage,
  portraitAlt: "Mushir Shaikh",
  state: "Gujarat",
  stateLogo: "/images/bizcoonlogo.png",
  stateLogoAlt: "Bizcoon",
  name: "Mushir Shaikh",
  heading: ["Beyond What We Make", "Lies What We", "Leave Behind"],
  text: "Mushir believes business is built not only through the services it provides, but also through the relationships it nurtures.",
  campaign: "/images/impact/merabharatlogo.png",
  campaignAlt: "Mujhse Mera Bharat Mahan",
};

// The five photo segments of the ring, clockwise from the upper left.
// Clicking a segment fills the centre of the ring with its title, text and detail.
// `iconImage` points to the matching illustration in /public/images.
export const contributions = [
  {
    id: "employees",
    iconImage: "/images/icon1.png",
    title: "Employee & Team Contribution",
    text: "Sky Media Services operates with a founder-led model supported by outsourced operational support.",
    detail: { label: "District", value: "Gandhinagar" },
    image: "/images/impact/impact-employees.png",
    imageAlt: "Sky Media Services team",
  },
  {
    id: "local",
    iconImage: "/images/icon5.png",
    title: "Local Contribution",
    text: "Through work with local advocates, financial institutions, builders and individuals, Mushir supports the communication and advertising needs of the city's business community.",
    detail: { label: "District", value: "Gandhinagar" },
    image: "/images/impact/impact-education.png",
    imageAlt: "A teacher helping children learn in a classroom",
  },
  {
    id: "community",
    iconImage: "/images/icon4.png",
    title: "Community Contribution",
    text: "Service extends beyond a business transaction. Mushir values being approachable, understanding people's requirements and offering support wherever he can.",
    detail: { label: "District", value: "Gandhinagar" },
    image: "/images/impact/impact-community-care.png",
    imageAlt: "Volunteers sharing essential groceries with a local family",
  },
  {
    id: "partners",
    iconImage: "/images/icon2.png",
    title: "Market Contribution",
    text: "By connecting clients with suitable newspaper publications, he helps businesses and individuals reach their intended audiences through print media.",
    detail: { label: "District", value: "Gandhinagar" },
    image: "/images/impact/impact-local-partners.png",
    imageAlt: "A business representative meeting local suppliers",
  },
  {
    id: "growth",
    iconImage: "/images/icon3.png",
    title: "Industry Contribution",
    text: "His experience across newspaper advertising and publication coordination provides practical industry understanding, while his willingness to explore new platforms keeps his work moving forward.",
    detail: { label: "District", value: "Gandhinagar" },
    image: "/images/impact/impact-team-growth.png",
    imageAlt: "An experienced laboratory employee mentoring a trainee",
  },
];
