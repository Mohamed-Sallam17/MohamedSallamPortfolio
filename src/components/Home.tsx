import { getFeatured, getProjects } from "@/lib/projects";
import Hero from "./Hero";
import Statement from "./Statement";
import Ring from "./Ring";
import Featured from "./Featured";
import Process from "./Process";
import Experience from "./Experience";
import Toolbox from "./Toolbox";
import StartProject from "./StartProject";
import Contact from "./Contact";

const all = getProjects();
const featured = getFeatured();

export default function Home() {
  return (<><Hero /><Statement /><Ring projects={all} /><Featured projects={featured} /><Process /><Experience /><Toolbox /><StartProject /><Contact /></>);
}
