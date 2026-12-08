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
