export type Vertical = {
  slug: string;
  index: string;
  roman: string;
  title: string;
  description: string;
  image: string;
  chips: string[];
  tags: string[];
};

export const VERTICALS: Vertical[] = [
  {
    slug: "digital-marketing",
    index: "01",
    roman: "(I)",
    title: "Digital Marketing",
    description:
      "Performance campaigns, lead generation, awareness and smart retargeting.",
    image: "/images/ecosystem-digital.jpg",
    chips: [
      "Google Ads",
      "Meta",
      "YouTube",
      "LinkedIn",
      "X",
      "Programmatic",
      "OTT",
      "Geofencing",
      "Taboola",
    ],
    tags: ["Performance", "Lead Gen", "Retargeting"],
  },
  {
    slug: "brand-strategy-creatives",
    index: "02",
    roman: "(II)",
    title: "Brand Strategy & Creatives",
    description:
      "Powerful brand stories through strategic thinking and compelling creative.",
    image: "/images/who-we-are-pdf.jpg",
    chips: [
      "Brand Identity",
      "Visual Systems",
      "Storytelling",
      "Art Direction",
      "Campaign Films",
      "Copywriting",
    ],
    tags: ["Positioning", "Design", "Films"],
  },
  {
    slug: "media-planning-buying",
    index: "03",
    roman: "(III)",
    title: "Media Planning & Buying",
    description:
      "Planning and negotiation across TV, print, radio, outdoor, digital and cinema.",
    image: "/images/ecosystem-media-pdf.jpg",
    chips: [
      "Television",
      "Print",
      "Radio",
      "OOH & Hoardings",
      "Transit",
      "Cinema",
      "Programmatic",
    ],
    tags: ["TV & Print", "OOH", "Cinema"],
  },
  {
    slug: "public-relations",
    index: "04",
    roman: "(IV)",
    title: "Public Relations",
    description:
      "Press coverage, reputation building, media relations and brand communication.",
    image: "/images/ecosystem-pr-pdf.jpg",
    chips: [
      "Press Releases",
      "Media Relations",
      "Corporate PR",
      "Crisis Comms",
      "ORM",
      "Thought Leadership",
    ],
    tags: ["Media Coverage", "Corporate PR", "ORM"],
  },
  {
    slug: "celebrity-influencer",
    index: "05",
    roman: "(V)",
    title: "Celebrity & Influencer",
    description:
      "Connecting brands with creators and celebrities through endorsements and partnerships.",
    image: "/images/ecosystem-celebrity-pdf.jpg",
    chips: [
      "Creators",
      "Celebrities",
      "Reels & Shorts",
      "Endorsements",
      "UGC Campaigns",
      "Talent Mgmt",
    ],
    tags: ["Creators", "Endorsements", "Content"],
  },
  {
    slug: "event-management",
    index: "06",
    roman: "(VI)",
    title: "Event Management",
    description:
      "Conceptualising, planning and executing events that leave a lasting brand impact.",
    image: "/images/ecosystem-event-pdf.jpg",
    chips: [
      "Product Launches",
      "Corporate Events",
      "Exhibitions",
      "Activations",
      "Conferences",
      "Stage Design",
    ],
    tags: ["Launches", "Activations", "Exhibitions"],
  },
];
