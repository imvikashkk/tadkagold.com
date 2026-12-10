export type Motif = "sun" | "grid" | "rings" | "bars" | "diag";

export type Title = {
  title: string;
  genre: string;
  from: string;
  to: string;
  motif: Motif;
};

// Placeholder line-up for the coming-soon page. Replace with real titles at launch.
export const TITLES: Title[] = [
  { title: "Masala Mafia", genre: "Crime Thriller", from: "#2b1300", to: "#ff8c1a", motif: "grid" },
  { title: "Dilli Dhaba", genre: "Drama", from: "#04131f", to: "#1e9bff", motif: "bars" },
  { title: "Kohra", genre: "Mystery", from: "#0b1a1c", to: "#3fbf9f", motif: "rings" },
  { title: "Desi Daaru Club", genre: "Comedy", from: "#2a1104", to: "#ffd43b", motif: "sun" },
  { title: "Sone Ki Chidiya", genre: "Period Drama", from: "#1f1206", to: "#f59f00", motif: "diag" },
  { title: "Saawan Aaya", genre: "Romance", from: "#061d26", to: "#2ec4b6", motif: "bars" },
  { title: "Mission Mangal Grah", genre: "Sci-Fi", from: "#05070f", to: "#5b7cff", motif: "rings" },
  { title: "Joint Family", genre: "Family", from: "#2a0f12", to: "#ff6b3d", motif: "sun" },
  { title: "Andheri Raat", genre: "Noir", from: "#0a0a0a", to: "#8a8f98", motif: "diag" },
  { title: "Dangal Ground", genre: "Sports Drama", from: "#1f1206", to: "#e0a24a", motif: "grid" },
  { title: "Bhoot Bangla", genre: "Horror", from: "#090306", to: "#c2183b", motif: "rings" },
  { title: "Border Line", genre: "Action", from: "#0f1612", to: "#7cc36e", motif: "diag" },
];

export const LANGUAGES = [
  "हिंदी",
  "English",
  "भोजपुरी",
  "தமிழ்",
  "తెలుగు",
  "मराठी",
  "বাংলা",
  "ਪੰਜਾਬੀ",
  "ગુજરાતી",
  "ಕನ್ನಡ",
];

// Launch date shown in the countdown. Change this when the date is final.
export const LAUNCH_DATE = "2027-01-26T00:00:00+05:30";

export const SUPPORT_EMAIL = "support@tadkagold.com";

export type Plan = { days: number; price: number; tag?: string; highlight?: boolean };

export const PLANS: Plan[] = [
  { days: 2, price: 169, tag: "Weekend binge" },
  { days: 7, price: 199, tag: "Most popular" },
  { days: 15, price: 299 },
  { days: 30, price: 399, tag: "Best value", highlight: true },
];

export const PLAN_FEATURES = [
  "Full library: Originals, movies & web series",
  "Watch on phone, tablet, laptop & TV",
  "Full HD & 4K on supported devices",
  "Download & watch offline",
  "No ads while you watch",
];

export const FOOTER_LINKS: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: "Tadka Gold",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Careers", href: "/careers" },
      { label: "Press", href: "/press" },
    ],
  },
  {
    heading: "Help",
    links: [
      { label: "Help Centre", href: "/help" },
      { label: "Supported Devices", href: "/devices" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Terms of Use", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Cookie Preferences", href: "/cookies" },
    ],
  },
];
