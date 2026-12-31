import { Art } from "@/components/Art";
import { Icon, type IconName } from "@/components/Icon";
import type { Project } from "@/lib/content";

export const external = { target: "_blank", rel: "noreferrer" } as const;

const iconFor = (href: string): IconName =>
  href.includes("github.com") ? "github" : href.includes("docs") ? "docs" : "abrir";

/** Logo real do projeto. Quem não tem logo fica só com o nome. */
export function Mark({ project }: { project: Project }) {
  if (!project.logo) return null;
  return (
    <span className={project.id === "nexo" ? "mark longa" : "mark"}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={project.logo} alt="" loading="lazy" />
    </span>
  );
}

/** O mesmo quadro para todos: a tela real ou, sem tela, a arte em blocos. */
function Frame({ project, seed }: { project: Project; seed: number }) {
  const picture = project.shot ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={project.shot} alt="" width={960} height={600} loading="lazy" />
  ) : (
    <Art seed={seed} ripe={false} />
  );
  const href = project.links[0]?.href;
  return href ? (
    <a className="tela" href={href} {...external} tabIndex={-1} aria-hidden="true">
      {picture}
    </a>
  ) : (
    <div className="tela">{picture}</div>
  );
}

export function Card({ project, seed }: { project: Project; seed: number }) {
  return (
    <li className="fruto" id={`p-${project.id}`} data-grow>
      <span className="ramo" aria-hidden="true" />
      <Frame project={project} seed={seed} />
      <div className="texto">
        <Mark project={project} />
        <div>
          <h3>{project.name}</h3>
          <p className="by">{project.by}</p>
        </div>
      </div>
      <p>{project.detail}</p>
      {project.links.length > 0 && (
        <p className="links">
          {project.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={iconFor(link.href) === "docs" ? "docs" : undefined}
              {...external}
            >
              <Icon name={iconFor(link.href)} />
              {link.label}
            </a>
          ))}
        </p>
      )}
    </li>
  );
}

export function Cards({ projects, seed = 0 }: { projects: Project[]; seed?: number }) {
  return (
    <ul className="cacho">
      {projects.map((project, index) => (
        <Card key={project.id} project={project} seed={seed + index} />
      ))}
    </ul>
  );
}
