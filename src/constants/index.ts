export const PORTFOLIO_URL = "https://greg-t-portfolio.vercel.app";
export const GITHUB_URL = "https://github.com/greg-motion-dev";

export interface NavLink {
  readonly label: string;
  readonly href: string;
}

export interface PerformanceImage {
  readonly id: string;
  readonly src: string;
  readonly width: number;
  readonly height: number;
}

export interface PerformanceImgPosition {
  readonly id: string;
  readonly left?: number;
  readonly right?: number;
  readonly bottom: number;
}

export type FeatureIcon = "mail" | "image" | "summary" | "share" | "pen";

export interface Feature {
  readonly id: number;
  readonly icon: FeatureIcon;
  readonly highlight: string;
  readonly text: string;
  readonly styles: string;
}

export interface FeatureSequence {
  readonly videoPath: string;
  readonly boxClass: string;
  readonly delay: number;
}

export interface FooterLink {
  readonly label: string;
  readonly link: string;
}

export const navLinks: readonly NavLink[] = [
  { label: "Design", href: "#product-viewer" },
  { label: "Chip", href: "#showcase" },
  { label: "Performance", href: "#performance" },
  { label: "Features", href: "#features" },
  { label: "Highlights", href: "#highlights" },
] as const;

export const noChangeParts: readonly string[] = [
  "Object_84",
  "Object_37",
  "Object_34",
  "Object_12",
  "Object_80",
  "Object_35",
  "Object_36",
  "Object_13",
  "Object_125",
  "Object_76",
  "Object_33",
  "Object_42",
  "Object_58",
  "Object_52",
  "Object_21",
  "Object_10",
] as const;

export const performanceImages: readonly PerformanceImage[] = [
  { id: "p1", src: "/images/performance/perf1-3x2.webp", width: 1120, height: 747 },
  { id: "p2", src: "/images/performance/perf2-3x2.webp", width: 1120, height: 747 },
  { id: "p3", src: "/images/performance/perf3-3x2.webp", width: 1120, height: 747 },
  { id: "p4", src: "/images/performance/perf4-3x2.webp", width: 1120, height: 747 },
  { id: "p5", src: "/images/performance/perf5-3x2.webp", width: 1120, height: 747 },
  { id: "p6", src: "/images/performance/perf6-3x2.webp", width: 1120, height: 747 },
  { id: "p7", src: "/images/performance/perf7-3x2.webp", width: 1120, height: 747 },
] as const;

export const performanceImgPositions: readonly PerformanceImgPosition[] = [
  {
    id: "p1",
    left: 5,
    bottom: 65,
  },
  {
    id: "p2",
    right: 10,
    bottom: 60,
  },
  {
    id: "p3",
    right: -5,
    bottom: 45,
  },
  {
    id: "p4",
    right: -10,
    bottom: 0,
  },
  {
    id: "p5",
    left: 20,
    bottom: 50,
  },
  {
    id: "p6",
    left: 2,
    bottom: 30,
  },
  {
    id: "p7",
    left: -5,
    bottom: 0,
  },
] as const;

export const features: readonly Feature[] = [
  {
    id: 1,
    icon: "mail",
    highlight: "Inbox Assist.",
    text: "Sorts the noise, drafts the replies, and flags what actually needs you.",
    styles: "left-5 md:left-20 top-[20%] opacity-0 translate-y-5",
  },
  {
    id: 2,
    icon: "image",
    highlight: "Image Studio.",
    text: "Describe a scene or tweak a photo in plain words, and watch it take shape.",
    styles: "right-5 md:right-20 top-[30%] opacity-0 translate-y-5",
  },
  {
    id: 3,
    icon: "summary",
    highlight: "Quick Summary.",
    text: "Condense long reads, reports, and meeting notes into the few lines that matter.",
    styles: "left-5 md:left-20 top-[50%] opacity-0 translate-y-5",
  },
  {
    id: 4,
    icon: "share",
    highlight: "Nova Share.",
    text: "Send photos and big files to a Nova Phone or any nearby device, no cables needed.",
    styles: "right-5 md:right-20 top-[70%] opacity-0 translate-y-5",
  },
  {
    id: 5,
    icon: "pen",
    highlight: "Write Assist.",
    text: "Tighten a draft, change its tone, or fix the grammar without leaving your app.",
    styles: "left-5 md:left-20 top-[90%] opacity-0 translate-y-5",
  },
] as const;

export const featureSequence: readonly FeatureSequence[] = [
  { videoPath: "/videos/feature-1.720p.mp4", boxClass: ".box1", delay: 1 },
  { videoPath: "/videos/feature-2.720p.mp4", boxClass: ".box2", delay: 0 },
  { videoPath: "/videos/feature-3.720p.mp4", boxClass: ".box3", delay: 0 },
  { videoPath: "/videos/feature-4.720p.mp4", boxClass: ".box4", delay: 0 },
  { videoPath: "/videos/feature-5.720p.mp4", boxClass: ".box5", delay: 0 },
] as const;

export const footerLinks: readonly FooterLink[] = [
  { label: "Portfolio", link: PORTFOLIO_URL },
  { label: "GitHub", link: GITHUB_URL },
] as const;
