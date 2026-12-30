// Product page copy adapted from CONTENT - FINAL CHANES.docx.
import logoSrc from "../assets/LOGO.png";
import tenderAdvertisements from "../assets/Images/PRODUCT& SERVICE/1. Tender Advertisements.png";
import legalNotice from "../assets/Images/PRODUCT& SERVICE/2. Legal Notice.png";
import displayAdvertisements from "../assets/Images/PRODUCT& SERVICE/3. Display Advertisements.png";
import corporateAdvertisements from "../assets/Images/PRODUCT& SERVICE/4. Corporate Advertisements.png";
import productAdvertisements from "../assets/Images/PRODUCT& SERVICE/5. Product Advertisements.png";
import classifiedAdvertisements from "../assets/Images/PRODUCT& SERVICE/6. Classified Advertisements.png";
import obituaryAdvertisements from "../assets/Images/PRODUCT& SERVICE/7. Obituary & Memorial Advertisements.png";

export const brand = {
  eyebrow: "Industry · Advertising · Print Media",
  logo: logoSrc,
  logoAlt: "Sky Media Services",
};

export const pitch = {
  headingBold1: "Advertising finds",
  headingLight: "its place",
  headingBold2: "with the right approach.",
  problem: {
    title: "The Challenge",
    text: "Different advertising requirements call for different formats and publications. Finding the right newspaper and coordinating the publication process can be difficult.",
  },
  solution: {
    title: "Our Approach",
    text: "Sky Media Services helps clients manage newspaper advertising through its publication network, industry experience and service-oriented approach.",
  },
};

export const productsUi = {
  eyebrow: "Advertising service",
  certificate: "/images/product/certificate.jpg",
  certificateAlt: "Quality certificate",
  adsLabel: "Sky Media Services",
};

const categoryImages = [
  tenderAdvertisements,
  legalNotice,
  displayAdvertisements,
  corporateAdvertisements,
  productAdvertisements,
  classifiedAdvertisements,
  obituaryAdvertisements,
];
const categories = [
  {
    name: "Tender Advertisements", code: "Public notices · procurement",
    text: "Publication of tender notices across relevant newspapers.",
    items: [
      ["Tender Notice", "Coordinate the format, publication requirements and release of tender notices."],
    ],
  },
  {
    name: "Legal Notices", code: "Public notices · legal communication",
    text: "Newspaper publication support for legal and public notices.",
    items: [
      ["Legal Notice", "Support for choosing the right publication and completing the notice process."],
    ],
  },
  {
    name: "Display Advertisements", code: "Brand communication · design",
    text: "Designed advertisement placements for businesses and organisations.",
    items: [
      ["Display Placement", "Coordinate an effective newspaper placement for business communication."],
    ],
  },
  {
    name: "Corporate Advertisements", code: "Company updates · announcements",
    text: "Communication of company announcements and business updates.",
    items: [
      ["Corporate Announcement", "Plan and publish a clear company update in the right newspaper."],
    ],
  },
  {
    name: "Product Advertisements", code: "Promotions · product launches",
    text: "Newspaper advertising to introduce and promote products.",
    items: [
      ["Product Launch", "Choose the right publication and format to introduce a product."],
    ],
  },
  {
    name: "Classified Advertisements", code: "Individual · business",
    text: "Small-format advertisements for individual and business requirements.",
    items: [
      ["Classified Advertisement", "Place a compact advertisement for a personal or business requirement."],
    ],
  },
  {
    name: "Obituary & Memorial Advertisements", code: "Remembrance · condolence",
    text: "Publication of remembrance and condolence notices.",
    items: [
      ["Obituary & Memorial", "Publication of remembrance and condolence notices."],
    ],
  },
].map((category, index) => {
  const image = categoryImages[index];
  return ({
  ...category,
  banner: image,
  bannerAlt: category.name,
  bannerLabel: "Advertising service",
  image,
  imageAlt: category.name,
  thumb: image,
  adsUrl: "#",
  items: category.items.map(([name, text], itemIndex) => {
    const itemImage = image;
    return ({
    name,
    code: "Advertising service",
    text,
    banner: itemImage,
    bannerAlt: name,
    bannerLabel: "Product overview",
    thumb: itemImage,
    thumbAlt: name,
  });}),
  });
});

// The showcase component consumes this named export.
export const products = categories;
