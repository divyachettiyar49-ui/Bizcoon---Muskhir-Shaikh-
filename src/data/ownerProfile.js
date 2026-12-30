// Founder profile copy supplied for Sky Media Services.
import standingCentral from "../assets/Images/PERSONAL/Standing Central.png";
import theManBehind from "../assets/Images/PERSONAL/The Man Behind the Business.png";
import workThatMeasures from "../assets/Images/PERSONAL/Work That Measures Experience.png";
import mediaWithPurpose from "../assets/Images/PERSONAL/Media With a Purpose.png";
import everyBusinessBeginning from "../assets/Images/PERSONAL/Every Business Has a Beginning.jpg";
import earlyYears from "../assets/Year Wise Images/Early Years.png";
import year1993 from "../assets/Year Wise Images/1993.png";
import year1995 from "../assets/Year Wise Images/1995.png";
import year2007 from "../assets/Year Wise Images/2007.png";
import year2012 from "../assets/Year Wise Images/2012.png";
import year2019 from "../assets/Year Wise Images/2019.png";
import year2025 from "../assets/Year Wise Images/2025.png";

export const owner = {
  wordmark: "/images/bizcoonlogo.png",
  wordmarkAlt: "Sky Media Services",
  portrait: standingCentral,
  portraitAlt: "Mushir Shaikh, Founder",
  caption: "Mushir Shaikh · The Founder",
  eyebrow: "Founder · Mushir Shaikh",
  watermark: "MUSHIR SHAIKH",
  backLabel: "Back to owner profile",
};

export const points = [
  {
    id: 1, layout: "story", pos: { x: 10, y: 6 },
    heading: ["The Man Behind", "the Business"],
    text: "Mushir Shaikh’s journey is one of steady work, professional relationships and the courage to build something of his own.",
    image: theManBehind, imageAlt: "Mushir Shaikh at work",
    tags: "Experience · Trust · Growth",
  },
  {
    id: 2, layout: "story", pos: { x: 2, y: 46 },
    heading: ["Work That Measures", "Experience"],
    text: "His years at Mumbai Samachar shaped his understanding of newspaper advertising, client relationships and media operations. In 2007, he became the Ahmedabad Branch In-charge.",
    image: workThatMeasures, imageAlt: "Mushir Shaikh at work",
    tags: "Patience · Commitment · Progress",
  },
  {
    id: 3, layout: "story", pos: { x: 26, y: 90 },
    heading: ["Media With", "A Purpose"],
    text: "For Mushir, good service begins with understanding the client's requirement and connecting it with the right publication. Professional conduct and lasting relationships remain central to his work.",
    image: mediaWithPurpose, imageAlt: "Mushir Shaikh at work",
    tags: "Understanding · Quality · Trust",
  },
  {
    id: 4, layout: "story", pos: { x: 105, y: 60 },
    heading: ["Every Business", "Has A Beginning"],
    text: "His entrepreneurial journey began in 2012 and gradually grew into an independent business.",
    image: everyBusinessBeginning, imageAlt: "Mushir Shaikh at work",
    tags: "Effort · Gratitude · Achievement",
  },
  {
    id: 5, layout: "journey", pos: { x: 83, y: 8 }, tags: "Personal · Practice · Progress",
    steps: [
      {
        heading: ["EARLY YEARS"],
        text: "Began working while studying in Class 10.", image: earlyYears, imageAlt: "Mushir Shaikh in his early years", label: "Responsibility · Persistence"
      },
      { heading: ["EDUCATION", "1993"], text: "Completed his graduation in Commerce.", image: year1993, imageAlt: "Mushir Shaikh's education milestone", label: "Education · Commerce" },
      { heading: ["NEW CHAPTER", "1995"], text: "Joined Mumbai Samachar.", image: year1995, imageAlt: "Mushir Shaikh beginning in media", label: "Experience · Media" },
      { heading: ["LEADERSHIP", "2007"], text: "Became Ahmedabad Branch In-charge.", image: year2007, imageAlt: "Mushir Shaikh in a leadership role", label: "Leadership · Responsibility" },
      { heading: ["ENTREPRENEURSHIP", "2012"], text: "Started Star Brother Advertising, operating under his brother's authorised business identity.", image: year2012, imageAlt: "Mushir Shaikh building his business", label: "Practice · Progress" },
      { heading: ["FULL-TIME", "2019"], text: "Left his full-time role and focused on the business.", image: year2019, imageAlt: "Mushir Shaikh focusing on entrepreneurship", label: "Commitment · Entrepreneurship" },
      { heading: ["INDEPENDENT FIRM", "2025"], text: "Established Sky Media Services as his independent firm.", image: year2025, imageAlt: "Sky Media Services milestone", label: "Sky Media Services · Growth" },
    ],
  },
];
