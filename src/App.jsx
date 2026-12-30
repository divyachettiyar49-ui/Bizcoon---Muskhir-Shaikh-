import HorizontalPages from "./components/HorizontalPages";
import InteractiveIndiaSection from "./components/InteractiveIndiaSection";
import OwnerProfileSection from "./components/OwnerProfileSection";
import ArizonSection from "./components/ArizonSection";
import ProductSection from "./components/ProductSection";
import ImpactSection from "./components/ImpactSection";
import FutureSection from "./components/FutureSection";
import LeadershipSection from "./components/LeadershipSection";
import ClosingSection from "./components/ClosingSection";
import "./App.css";

// Pages scroll horizontally in this order.
// `numbered: false` = start screen (no number button); the rest are numbered 01, 02, ...
// `stages: n` = the page has n layouts that scroll/keys/swipes step through before the next page.
// To add a page, append an entry — its number button appears automatically.
const pages = [
  { id: "india", label: "India map", numbered: false, element: <InteractiveIndiaSection /> },
  { id: "owner", label: "Owner profile", element: <OwnerProfileSection /> },
  {
    id: "arizon",
    label: "Business",
    stages: 4,
    element: (props) => <ArizonSection {...props} />,
  },
  {
    id: "product",
    label: "Services",
    stages: 2,
    element: (props) => <ProductSection {...props} />,
  },
  { id: "impact", label: "Impact", element: <ImpactSection /> },
  {
    id: "future",
    label: "Future",
    stages: 2,
    element: (props) => <FutureSection {...props} />,
  },
  {
    id: "leadership",
    label: "Leadership",
    stages: 2,
    linkOnly: true, // layout 2 (the articles) opens only from the dash buttons on layout 1
    element: (props) => <LeadershipSection {...props} />,
  },
  // The red closing screen: no number button (the 01..06 buttons hide while it is on screen).
  { id: "closing", label: "Closing", numbered: false, element: <ClosingSection /> },
];

export default function App() {
  return <HorizontalPages pages={pages} />;
}
