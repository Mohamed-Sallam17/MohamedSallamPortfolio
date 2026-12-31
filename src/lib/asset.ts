/** Prefix for files in /public. Empty on a normal deploy. */
export const asset = (path: string) => (process.env.NEXT_PUBLIC_ASSET_BASE ?? "") + path;
export const isPreview = process.env.NEXT_PUBLIC_PREVIEW === "1";
