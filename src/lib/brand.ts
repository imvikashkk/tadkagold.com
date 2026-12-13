// Site theme — shared by server and client components (kept out of 'use client' files on purpose).
// Every component reads its colours from here, so a sister site (tadkagold, …) re-themes by editing only this file.
export const INK = '#0E0A07'; // warm near-black
export const PANEL = '#1B130C';
export const LINE = 'rgba(233,190,95,.16)'; // faint gold hairline
export const CREAM = '#F6EEDD';
export const YELLOW = '#E9BE5F'; // antique gold — accent (text, borders, icons)
export const RED = '#E0405A'; // kumkum — second accent (badges, errors)

// Big accent surfaces: selected plan, Pay / CTA buttons, membership pass (a colour or a gradient)
export const ACCENT_FILL = 'linear-gradient(135deg, #FBE6A6 0%, #E9BE5F 35%, #C38B2C 70%, #EFCB76 100%)';
// Wordmark fill (colour or gradient) and the hard offset shadow under the wordmark / CTA buttons
export const LOGO_FILL = 'linear-gradient(180deg, #FFF1C4 0%, #EBC261 45%, #B9832A 100%)';
export const SHADOW = '#6B0F22'; // deep maroon
// Line under the site header (colour or gradient)
export const RULE = `linear-gradient(90deg, transparent, ${YELLOW}88, transparent)`;
// Animated "hot" word + login button on /auth
export const HOT_GRADIENT = `linear-gradient(90deg, #C38B2C, #FFF1C4, ${YELLOW}, #C38B2C)`;
export const BTN_GRADIENT = `linear-gradient(90deg, #9A6A1E, #C38B2C, ${YELLOW}, #FBE6A6, ${YELLOW}, #C38B2C, #9A6A1E)`;
// Info pages' brand-text gradient (left → right)
export const BRAND_STOPS = ['#C38B2C', '#E9BE5F', '#FBE6A6'] as const;

// Text on the animated /auth login button (BTN_GRADIENT)
export const BTN_TEXT = INK;
// Colour swatches shown on /press
export const PRESS_COLORS = [
  { name: 'Tadka Gold', hex: YELLOW },
  { name: 'Kumkum', hex: RED },
  { name: 'Maroon', hex: SHADOW },
  { name: 'Cream', hex: CREAM },
  { name: 'Ink', hex: INK },
];

// CSS variables for places that can't take a JS value (Tailwind classes, globals.css) — set on <html>
export const CSS_VARS = {
  '--k-ink': INK,
  '--k-cream': CREAM,
  '--k-accent': YELLOW,
  '--k-red': RED,
  '--brand-1': BRAND_STOPS[0],
  '--brand-2': BRAND_STOPS[1],
  '--brand-3': BRAND_STOPS[2],
} as Record<string, string>;
