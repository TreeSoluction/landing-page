import { Mark } from "@/components/Project";
import { Stage } from "@/components/Stage";
import type { Project } from "@/lib/content";

/**
 * O fruto cai, volta para a terra e alimenta o que vem depois. Cada raiz junta as ideias que foram
 * dar no mesmo lugar, seguindo `became`: um projeto no ar ou a própria terra. Dentro da raiz e
 * entre as raízes, vale a ordem da lista em lib/content.ts.
 */
export function Compost({ projects }: { projects: Project[] }) {
  const find = (id?: string) => projects.find((project) => project.id === id);
  const end = (project: Project): Project => {
    const next = find(project.became);
    return next ? end(next) : project;
  };
  const roots = new Map<Project, Project[]>();
  for (const project of projects.filter((item) => item.ended)) {
    const last = end(project);
    roots.set(last, [...(roots.get(last) ?? []), project]);
  }

  return (
    <ul className="adubo">
      {[...roots].map(([last, fallen]) => (
        <li key={last.id} data-grow>
          <ol className="fio">
            {fallen.map((old) => {
              const next = find(old.became);
              return (
                <li key={old.id}>
                  <div className="texto">
                    <Mark project={old} />
                    <div>
                      <h3>{old.name}</h3>
                      {old.by && <p className="by">{old.by}</p>}
                    </div>
                  </div>
                  <p>{old.detail}</p>
                  {next?.ended && <p className="depois">Virou o {next.name}.</p>}
                </li>
              );
            })}
          </ol>
          {last.ended ? (
            <div className="destino">
              <Stage name="broto" />
              <span>{last.destino ?? "Voltou para a terra e nutre a árvore"}</span>
            </div>
          ) : (
            <a className="destino" href={`#p-${last.id}`}>
              {last.shot && (
                <span className="tela">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={last.shot} alt="" width={960} height={600} loading="lazy" />
                </span>
              )}
              <Mark project={last} />
              <span>
                Nutriram o <strong>{last.name}</strong>
              </span>
            </a>
          )}
        </li>
      ))}
    </ul>
  );
}
