function ProjectCard({ project }) {
  return (
    <article className="project-card premium-card overflow-hidden rounded-3xl flex flex-col h-full">
      <div className="project-image relative h-[35vh] shrink-0 overflow-hidden">
        <img
          src={project.screenshot || project.profileImage || project.image}
          alt={project.imgAlt || project.title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover object-top"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
        {project.featured && (
          <span className="absolute left-4 top-4 rounded-full bg-violet-400 px-3 py-1 text-xs font-bold text-slate-950">
            Featured
          </span>
        )}
      </div>

      <div className="project-content flex flex-1 flex-col justify-between gap-5 p-5">
        <div className="space-y-4">
          <h3 className="text-2xl lg:text-3xl">{project.title}</h3>
          <p className="text-(--text-muted)">{project.description}</p>
          <div className="tech-stack flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                className="tech-badge inline-block w-max px-3 py-1.5 bg-violet-400/10 border border-violet-400/20 text-violet-300 rounded-full whitespace-nowrap text-sm"
                key={tag}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-4 actions-btn mt-auto">
          {project.links.live && project.links.live !== "#" && (
            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center bg-white/5 hover:bg-violet-400 hover:text-slate-950 border border-(--border) font-semibold py-2.5 px-4 rounded-xl transition-colors"
            >
              Visit Site
            </a>
          )}
          {project.links.github && project.links.github !== "#" && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 text-center bg-white/5 hover:bg-violet-400 hover:text-slate-950 border border-(--border) font-semibold py-2.5 px-4 rounded-xl transition-colors"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
