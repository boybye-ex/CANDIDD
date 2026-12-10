export interface PortfolioImage {
  id: string;
  src: string;
  alt: string;
  title: string;
  year: number;
  width: number;
  height: number;
  set: "People" | "Energy";
}

/**
 * Photographer's frames in /public/portfolio.
 * width/height must match the files (used for layout + Next image props).
 */
export const portfolio: PortfolioImage[] = [
  {
    id: "12",
    src: "/portfolio/12.jpg",
    alt: "Woman with braids and glasses smiling at a nighttime outdoor event",
    title: "Night Smile",
    year: 2026,
    width: 960,
    height: 1280,
    set: "People",
  },
  {
    id: "13",
    src: "/portfolio/13.jpg",
    alt: "Woman laughing under a patio umbrella at a sunny outdoor gathering",
    title: "Mid Laugh",
    year: 2026,
    width: 1066,
    height: 1600,
    set: "Energy",
  },
  {
    id: "14",
    src: "/portfolio/14.jpg",
    alt: "Woman with short hair sticking her tongue out at a daytime outdoor event",
    title: "Play",
    year: 2026,
    width: 1066,
    height: 1600,
    set: "Energy",
  },
  {
    id: "15",
    src: "/portfolio/15.jpg",
    alt: "Close portrait of a man in a light blue cap and blue glasses, a tree embroidered on his jacket",
    title: "Blue Cap",
    year: 2026,
    width: 1200,
    height: 1600,
    set: "People",
  },
  {
    id: "16",
    src: "/portfolio/16.jpg",
    alt: "Two women smiling in sunlight outside a shop, one in white and one in an orange ruffled dress",
    title: "Storefront",
    year: 2026,
    width: 1067,
    height: 1600,
    set: "Energy",
  },
  {
    id: "17",
    src: "/portfolio/17.jpg",
    alt: "Two women outdoors, their fingertips meeting in a small heart",
    title: "Small Heart",
    year: 2026,
    width: 1067,
    height: 1600,
    set: "Energy",
  },
  {
    id: "18",
    src: "/portfolio/18.jpg",
    alt: "Two men beside a tall wall light, one looking down at a phone",
    title: "The Bar",
    year: 2026,
    width: 1067,
    height: 1600,
    set: "People",
  },
  {
    id: "19",
    src: "/portfolio/19.jpg",
    alt: "Portrait of a man in a backwards grey cap and blue glasses",
    title: "Backwards",
    year: 2026,
    width: 1067,
    height: 1600,
    set: "People",
  },
  {
    id: "20",
    src: "/portfolio/20.jpg",
    alt: "Woman in a white floral dress and a round gold pendant, seated at a table",
    title: "Gold Disc",
    year: 2026,
    width: 1067,
    height: 1600,
    set: "People",
  },
  {
    id: "21",
    src: "/portfolio/21.jpg",
    alt: "Young man in a black beanie and white T-shirt seated at a table",
    title: "Beanie",
    year: 2026,
    width: 1067,
    height: 1600,
    set: "People",
  },
  {
    id: "22",
    src: "/portfolio/22.jpg",
    alt: "Woman in a purple satin dress, one hand resting against her face",
    title: "Purple",
    year: 2026,
    width: 1067,
    height: 1600,
    set: "People",
  },
  {
    id: "23",
    src: "/portfolio/23.jpg",
    alt: "Woman with locs in an updo, smiling in a royal blue top",
    title: "Blue Smile",
    year: 2026,
    width: 1067,
    height: 1600,
    set: "People",
  },
  {
    id: "24",
    src: "/portfolio/24.jpg",
    alt: "Man in a tan shirt resting his chin on his hand, a black sleeve on his arm",
    title: "The Sleeve",
    year: 2026,
    width: 1067,
    height: 1600,
    set: "People",
  },
  {
    id: "25",
    src: "/portfolio/25.jpg",
    alt: "Older woman in glasses and a turquoise blouse printed with lilies",
    title: "Lilies",
    year: 2026,
    width: 1067,
    height: 1600,
    set: "People",
  },
  {
    id: "26",
    src: "/portfolio/26.jpg",
    alt: "Woman with long braids and red lipstick in a white off-shoulder top",
    title: "Red Lip",
    year: 2026,
    width: 1067,
    height: 1600,
    set: "People",
  },
  {
    id: "27",
    src: "/portfolio/27.jpg",
    alt: "Woman with long braids in a light blue top, hand at her chin",
    title: "Light Blue",
    year: 2026,
    width: 1067,
    height: 1600,
    set: "People",
  },
  {
    id: "28",
    src: "/portfolio/28.jpg",
    alt: "Woman with long braids in a pale polka-dot halter",
    title: "Polka",
    year: 2026,
    width: 1067,
    height: 1600,
    set: "People",
  },
  {
    id: "29",
    src: "/portfolio/29.jpg",
    alt: "Older man in a cream polo seated in front of gold and black balloons",
    title: "Balloons",
    year: 2026,
    width: 1067,
    height: 1600,
    set: "People",
  },
  {
    id: "30",
    src: "/portfolio/30.jpg",
    alt: "A woman in blue laughing beside a seated man, gold balloons behind them",
    title: "The Laugh",
    year: 2026,
    width: 1067,
    height: 1600,
    set: "Energy",
  },
  {
    id: "31",
    src: "/portfolio/31.jpg",
    alt: "Man in a light blue cap looking down, a plant leaf in the foreground",
    title: "Looking Down",
    year: 2026,
    width: 1200,
    height: 1600,
    set: "People",
  },
];

export const ogImage = portfolio[0];

export const shootTypes = [
  "Portrait",
  "Event",
  "Documentary",
  "Editorial",
  "Other",
] as const;

export type ShootType = (typeof shootTypes)[number];

export const portfolioSets = ["People", "Energy"] as const;

export type PortfolioSet = (typeof portfolioSets)[number];

export function getImageById(id: string) {
  return portfolio.find((image) => image.id === id);
}
