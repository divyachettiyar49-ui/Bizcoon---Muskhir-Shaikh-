// All content for page 06 (the "Leadership" page: 2 layouts) and the closing screen.
// Every image is a plain <img> â€” swap the file paths for your real files in public/images/leadership/.
// Texts marked (placeholder) are neutral filler to replace.
import standingCentral from "../assets/Images/LEADERSHIP/Standing Central.png";
import standingContribution from "../assets/Images/CONTRIBUTION/Standing.png";
import articleBanner from "../assets/Images/ARTICLE/BANNER.png";

export const leadership = {
  wordmark: "/images/bizcoonlogo.png",
  wordmarkAlt: "Bizcoon",
  watermark: "THE LEADERSHIP",
};

// ---- Layout 1: the thinking behind the vision ----
export const vision = {
  quoteMark: "/images/leadership/quote-mark.svg", // paired opening quotation mark on the strip edge
  portrait: standingCentral, // transparent PNG cut-out, sits on the red strip
  portraitAlt: "Mushir Shaikh, Founder",
  bulb: "/images/leadership/ideamanvector.png", // head-and-bulb line art on the right
  bulbAlt: "A head with a light bulb, a picture of an idea",
  // The short line on the left. `accent` is shown in red.
  statement: {
    lead: ["Hard work brings", "you forward."],
    accent: ["Honesty builds trust.", "Good behaviour keeps relationships strong."],
  },
  author: "Mushir Shaikh",
  eyebrow: "The Thinking Behind the Journey",
  heading: ["Business, Leadership", "& The Future"],
  // The Article button opens the related article section.
  messages: [
    {
      label: "Article",
      paragraphs: [
        "His approach to leadership is rooted in steady progress and a willingness to learn.",
        "While continuing to build on print media experience, he is looking towards digital platforms and preparing the next generation to take the journey forward.",
      ],
    },
  ],
};

// ---- Layout 2: about me + stories ----
export const about = {
  heading: "About Me",
  portrait: standingContribution,
  portraitAlt: "Mushir Shaikh",
  caption: "Building a business through steady work, honesty and lasting relationships.",
  connectHeading: "Let's Connect",
  // Replace each href with the real profile link.
  socials: [
    { id: "facebook", label: "Facebook", href: "#" }, // (placeholder)
    { id: "x", label: "X", href: "#" }, // (placeholder)
    { id: "instagram", label: "Instagram", href: "#" }, // (placeholder)
    { id: "youtube", label: "YouTube", href: "#" }, // (placeholder)
  ],
};

export const storiesHeading = "Recent Stories";

// The list on the right. Clicking one shows its banner and text in the centre.
const storyText = "A journey shaped by everyday work, honest relationships and the willingness to learn.";

export const stories = [
  {
    id: "founders-philosophy",
    title: "The Value of Showing Up",
    articleTitle: "The Value of Showing Up: A Journey Built on Hard Work, Honesty and Relationships",
    date: "Hard work · honesty · relationships",
    image: articleBanner,
    thumb: "/images/leadership/article page img.png",
    imageAlt: "Chemical industry professionals at work",
    subtitle: "Some journeys begin with a plan. Others take shape one working day at a time.",
    sections: [
      {
        paragraphs: [
          "For Mushir Shaikh, the journey has always been about taking the next step.",
          "Mushir began working while still in school. At that stage, life was less about choosing a profession and more about taking responsibility. From a cloth shop to a hotel, and eventually to the newspaper industry, each experience introduced him to different kinds of work and to people.",
        ],
      },
      {
        heading: "Learning Through Everyday Work",
        paragraphs: [
          "When he joined Mumbai Samachar in 1995, he entered an industry that would shape much of his professional life. Over the years, he learned the language of advertising, understood client requirements and built relationships across the print media landscape.",
          "His journey to becoming Ahmedabad Branch In-charge in 2007 came through years of showing up, learning and doing the work.",
        ],
      },
      {
        heading: "The Habit of Building Something of His Own",
        paragraphs: [
          "In 2012, while still employed, Mushir began building a business with his brother under the name Star Brother Advertising. What started on a modest scale gradually developed alongside his professional responsibilities.",
          "After leaving his full-time position in 2019, he gave the business his complete attention.",
        ],
      },
      {
        heading: "A Simple Way of Doing Business",
        paragraphs: [
          "When Mushir speaks about what matters, he returns to hard work, honesty and service. He believes in speaking properly, understanding what people need and handling their work with care.",
          "His approach is practical: understand the requirement, find the right publication and maintain the relationship beyond a single transaction.",
        ],
      },
      {
        heading: "Making Room for What Comes Next",
        paragraphs: [
          "Mushir understands that the media landscape is changing. Print continues to serve an important purpose, but digital and social media are becoming part of how people discover information.",
          "Strengthening operations, exploring digital advertising and gradually bringing his son into the business are part of this next chapter.",
        ],
      },
      {
        heading: "The Journey Continues",
        paragraphs: [
          "Looking back, Mushir's story is shaped not by one position or milestone, but by the willingness to work, the patience to learn and the courage to begin again.",
          "Perhaps progress does not always need to be hurried. Sometimes, it is built through honest work, good relationships and the willingness to take the next step.",
        ],
      },
    ],
    closingQuestion: "The journey continues through honest work, good relationships and the willingness to take the next step.",
    editorialNote: "",
  },
  {
    id: "first-customer",
    title: "Building Through Relationships",
    date: "Service & trust",
    image: "/images/leadership/story-2.jpg",
    thumb: "/images/leadership/story-2.jpg",
    imageAlt: "The first customer",
    paragraphs: [
      "Mushir's experience has shown that lasting relationships are built through understanding requirements and handling work with care.",
      "In newspaper advertising, trust grows through consistent communication and dependable publication coordination.",
    ],
  },
  {
    id: "quality-over-speed",
    title: "Steady Progress",
    date: "Learning & adaptation",
    image: "/images/leadership/story-3.jpg",
    thumb: "/images/leadership/story-3.jpg",
    imageAlt: "Quality over speed",
    paragraphs: [
      "His approach to leadership is rooted in steady progress rather than hurried expansion.",
      "A business must remain willing to learn and adapt as the media industry changes.",
    ],
  },
  {
    id: "handshake-deal",
    title: "The Future of Media Advertising",
    date: "Print & digital",
    image: "/images/leadership/story-4.jpg",
    thumb: "/images/leadership/story-4.jpg",
    imageAlt: "A handshake deal",
    paragraphs: [
      "Print media continues to serve an important purpose, while social media and digital platforms are becoming part of everyday communication.",
      "Mushir's vision is to carry print media experience into new formats and emerging opportunities.",
    ],
  },
  {
    id: "learning-from-mistakes",
    title: "Leadership Through Responsibility",
    date: "People & service",
    image: "/images/leadership/story-5.jpg",
    thumb: "/images/leadership/story-5.jpg",
    imageAlt: "Learning from mistakes",
    paragraphs: [
      "Hard work, honesty and good behaviour shape Mushir's understanding of leadership.",
      "For him, speaking well, listening carefully and delivering service responsibly matter as much as the final work.",
    ],
  },
  {
    id: "building-the-team",
    title: "Beyond Business: The Next Chapter",
    date: "Building for the next generation",
    image: "/images/leadership/story-6.jpg",
    thumb: "/images/leadership/story-6.jpg",
    imageAlt: "Building the team",
    paragraphs: [
      "His son is expected to gradually become part of the business after gaining experience in journalism, video editing and marketing.",
      "The aim is to prepare the next generation while strengthening the existing foundation and carrying the journey forward.",
    ],
  },
];

// ---- Closing screen (red, after page 06) ----
export const closing = {
  mark: "/images/leadership/crescent-mark.svg",
  markAlt: "Bizcoon mark",
  lines: ["Built through honest work.", "Carried forward by relationships."],
};
