"use client";
import { asset } from "@/lib/asset";
import { visibleLink, type Project } from "@/lib/projects";
import { TLink } from "./Shell";

export default function ProjectPage({ project: p, next }: { project: Project; next: Project }) {
  const url = visibleLink(p);
  return (
    <article className="project" style={{ "--bg": p.colors.background, "--ink": p.colors.text } as React.CSSProperties}>
      <header>
        <div><h1>{p.title}</h1></div>
        <div className="pj-info">
          <p className="lead">{p.summary}</p>
          <dl>
            <div><dt>Type</dt><dd>{p.type}</dd></div>
            <div><dt>Platform</dt><dd>{p.platform}</dd></div>
            <div><dt>Built with</dt><dd>{p.stack.join(", ")}</dd></div>
          </dl>
          <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          {url && <a className="btn cur" href={url} target="_blank" rel="noreferrer">Visit the site</a>}
        </div>
      </header>
      <figure>
        <div className="f-dots" aria-hidden="true"><i /><i /><i /></div>
        <img src={asset(p.images.full)} width={p.images.width} height={p.images.height} alt={`Full home page of ${p.title}, as delivered`} />
        <figcaption>The page as it looked at delivery. The live site may have changed since.</figcaption>
      </figure>
      <TLink href={`/work/${next.slug}`} className="next" style={{ background: next.colors.background, color: next.colors.text, "--nbg": next.colors.background } as React.CSSProperties}>
        <span>Next project</span><strong>{next.title}<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M8 24h31M26 10l14 14-14 14" /></svg></strong>
      </TLink>
    </article>
  );
}
