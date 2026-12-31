/**
 * The only place that reads project data.
 * Today it reads src/data/projects.json. When /create-project is built,
 * swap the source here (database or API) and no page has to change.
 */
import data from "@/data/projects.json";

export type Project = {
  slug: string;
  title: string;
  /** Kept for the Arabic version of the site. Not shown yet. */
  titleAr: string;
  platform: string;
  type: string;
  /** Featured projects scroll on the home page, in featuredOrder. */
  featured: boolean;
  featuredOrder: number | null;
  order: number;
  summary: string;
  features: string[];
  stack: string[];
  colors: { background: string; text: string };
  images: { full: string; strip: string; texture: string; width: number; height: number };
  /** Client sites get redesigned, so links stay hidden unless `show` is true. */
  link: { url: string | null; show: boolean };
};

const all = (data.projects as Project[]).slice().sort((a, b) => a.order - b.order);

export const getProjects = () => all;
export const getFeatured = () => all.filter((p) => p.featured).sort((a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99));
export const getProject = (slug: string) => all.find((p) => p.slug === slug);
export const getNext = (slug: string) => all[(all.findIndex((p) => p.slug === slug) + 1) % all.length];
export const getPlatforms = () => [...new Set(all.map((p) => p.platform))];
export const visibleLink = (p: Project) => (p.link.show && p.link.url ? p.link.url : null);
