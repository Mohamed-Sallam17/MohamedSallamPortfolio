/**
 * Saved looks. Change ACTIVE to switch the whole site.
 *  - "gold":  solid black and yellow. Its colours are the variables in src/app/colors.css
 *  - "slate": slate grey and soft yellow, colorhunt 222831 / 393E46 / FFD369 / EEEEEE
 *  - "red":   solid black, glass edges, red as the accent, colorhunt 000000 / 830000 / BC0202 / FF0000
 *  - "glass": dark glass with blue, teal and amber light
 *  - "sun":   the original yellow and blue
 * All but "sun" share src/app/theme-glass.css; the colours are the variables at its top.
 */
export const palettes = {
  slate: { ground: "#222831", panel: "#393E46", accent: "#FFD369", text: "#EEEEEE" },
  red: { ground: "#000000", deep: "#830000", main: "#BC0202", bright: "#FF0000", text: "#FFFFFF" },
  glass: { ground: "#07080F", text: "#F3F4FA", accent: "#FFBE0B", glowBlue: "#2733E6", glowTeal: "#0E9FB8", glowAmber: "#FF9A1F" },
  sun: { sun: "#FFBE0B", blue: "#2733E6", ink: "#17130A", paper: "#FFFFFF", chipBlue: "#4A55FF", chipOrange: "#FF7A45" },
} as const;

export type Look = "gold" | keyof typeof palettes;
const ACTIVE: Look = "gold";
export const look: Look = (process.env.NEXT_PUBLIC_SKIN as Look) || ACTIVE;
/** Flat looks use one solid ground everywhere. */
export const isFlat = look === "red" || look === "slate" || look === "gold";
export const isGlass = look !== "sun";
/** Attributes for <html>. */
export const skinAttrs = { "data-skin": isGlass ? "glass" : "sun", "data-tone": look === "gold" ? "slate" : look, "data-ground": look === "gold" ? "black" : undefined, "data-flat": isFlat ? "" : undefined };
export const browserColor = look === "gold" ? "#000000" : look === "sun" ? palettes.sun.sun : palettes[look].ground;

/** Background behind a featured project. */
export function stageColor(hex: string) {
  if (isFlat) return "var(--ground)";
  if (!isGlass) return hex;
  const n = parseInt(hex.slice(1), 16), mix = (c: number, d: number) => Math.round(c * 0.24 + d * 0.76);
  return `rgb(${mix(n >> 16, 9)}, ${mix((n >> 8) & 255, 10)}, ${mix(n & 255, 19)})`;
}

/** Colours of the sample cup shop in the process section. */
export const cups = look === "gold"
  ? { a: "var(--color-text)", b: "var(--color-accent)", items: [
      ["Gold cup", "$14", "color-mix(in srgb, var(--color-accent) 22%, white)", "var(--color-accent)"],
      ["Slate cup", "$16", "color-mix(in srgb, var(--color-line) 18%, white)", "var(--color-line)"],
      ["Ink cup", "$15", "var(--color-text)", "var(--color-surface)"]] }
  : look === "slate"
  ? { a: "#eeeeee", b: "#ffd369", items: [["Gold cup", "$14", "#fff1cf", "#ffd369"], ["Slate cup", "$16", "#dfe3e9", "#393e46"], ["Ink cup", "$15", "#eeeeee", "#222831"]] }
  : look === "red"
  ? { a: "#ffffff", b: "#ff0000", items: [["Ruby cup", "$14", "#ffdede", "#ff0000"], ["Wine cup", "$16", "#f4d3d3", "#830000"], ["Ink cup", "$15", "#e6e2e2", "#1a0000"]] }
  : { a: "#fff4dc", b: "#ffbe0b", items: [["Sand cup", "$14", "#f6e3c0", "#d8552b"], ["Sea cup", "$16", "#d9ecf2", "#1f5fa8"], ["Olive cup", "$15", "#eef0d5", "#5d7a2a"]] };

/** Read a colour variable from the page as [r, g, b], 0 to 255. */
export function cssColor(name: string): [number, number, number] {
  const el = document.createElement("i"); el.style.color = `var(${name})`; document.body.append(el);
  const m = getComputedStyle(el).color.match(/[\d.]+/g)!.map(Number); el.remove();
  return [m[0], m[1], m[2]];
}
