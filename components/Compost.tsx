import { Art } from "@/components/Art";
import { Mark } from "@/components/Project";
import { Stage } from "@/components/Stage";
import type { Project } from "@/lib/content";

/**
 * O fruto cai, volta para a terra e alimenta o que vem depois. Cada linha liga a ideia antiga,
 * pela raiz, ao projeto que nasceu dela (`became`). Sem `became`, alimenta a própria árvore.
 */
export function Compost({ fallen, projects }: { fallen: Project[]; projects: Project[] }) {
  return (
    <ul className="adubo">
      {fallen.map((old, index) => {
        const next = projects.find((project) => project.id === old.became);
        return (
          <li key={old.id} data-grow>
            <div className="antigo">
              <div className="tela">
                <Art seed={index + 3} ripe fallen />
              </div>
              <div className="texto">
                <Mark project={old} />
                <div>
                  <h3>{old.name}</h3>
                  <p className="by">{old.by}</p>
                </div>
              </div>
              <p>{old.detail}</p>
            </div>
            <span className="raizes" aria-hidden="true" />
            {next ? (
              <a className="novo" href={`#p-${next.id}`}>
                {next.shot && (
                  <span className="tela">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={next.shot} alt="" width={960} height={600} loading="lazy" />
                  </span>
                )}
                <Mark project={next} />
                <span>
                  Virou o <strong>{next.name}</strong>
                </span>
              </a>
            ) : (
              <div className="novo">
                <Stage name="broto" />
                <span>Voltou para a terra e nutre a árvore</span>
              </div>
            )}
          </li>
        );
      })}
    </ul>
  );
}
