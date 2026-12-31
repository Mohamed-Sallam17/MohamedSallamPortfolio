import type { Metadata } from "next";
import { getPlatforms, getProjects } from "@/lib/projects";
import WorkGrid from "@/components/WorkGrid";
import Contact from "@/components/Contact";

export const metadata: Metadata = { title: "All projects", description: "Every store and website Mohamed Sallam has built on Salla, Zid and WordPress." };

export default function Page() {
  return (<><WorkGrid projects={getProjects()} platforms={getPlatforms()} /><Contact /></>);
}
