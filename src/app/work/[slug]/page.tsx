import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getNext, getProject, getProjects } from "@/lib/projects";
import ProjectPage from "@/components/ProjectPage";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => getProjects().map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.summary } : {};
}
export default async function Page({ params }: Props) {
  const p = getProject((await params).slug);
  if (!p) notFound();
  return <ProjectPage project={p} next={getNext(p.slug)} />;
}
