import { createRoot } from "react-dom/client";
import { usePathname } from "next/navigation";
import Shell from "@/components/Shell";
import Home from "@/components/Home";
import WorkGrid from "@/components/WorkGrid";
import ProjectPage from "@/components/ProjectPage";
import Contact from "@/components/Contact";
import { getNext, getPlatforms, getProject, getProjects } from "@/lib/projects";

function App() {
  const path = usePathname();
  const p = path.startsWith("/work/") ? getProject(path.slice(6)) : undefined;
  return (
    <Shell>
      <div key={path}>
        {p ? <ProjectPage project={p} next={getNext(p.slug)} />
          : path === "/work" ? <><WorkGrid projects={getProjects()} platforms={getPlatforms()} /><Contact /></> : <Home />}
      </div>
    </Shell>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
