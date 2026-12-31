import { Grow } from "@/components/Grow";
import { Ground } from "@/components/Fallen";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/Logo";
import { PedidoForm } from "@/components/PedidoForm";
import { Compost } from "@/components/Compost";
import { Cards, external } from "@/components/Project";
import { Snap } from "@/components/Snap";
import { Stage } from "@/components/Stage";
import { Tree } from "@/components/Tree";
import { people, projects, stages, whatsapp } from "@/lib/content";

// Lê as chaves do ambiente a cada acesso, para a mesma imagem servir em qualquer lugar.
export const dynamic = "force-dynamic";

const linkedin = "https://www.linkedin.com/company/soluction-tree";
const github = "https://github.com/TreeSoluction";

export default function Home() {
  const email = process.env.CONTACT_EMAIL || "soluction@soluctiontree.com";
  const siteKey = process.env.TURNSTILE_SITE_KEY ?? "";
  // A árvore cresce para cima: em cada área, o mais novo fica perto da copa e o mais antigo perto da raiz.
  const ordered = [...projects].sort((a, b) => (b.since ?? "9999").localeCompare(a.since ?? "9999"));
  const active = ordered.filter((project) => !project.ended && !project.unreleased);
  const unreleased = ordered.filter((project) => project.unreleased);

  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <header className="top">
        <div className="wrap">
          <a className="brand" href="#">
            <Logo />
          </a>
          <nav aria-label="Seções">
            <a href="#frutos">Projetos</a>
            <a href="#nos">Quem somos</a>
            <a href="#como">Como fazemos</a>
            <a href="#pedido">Solicitar projeto</a>
          </nav>
        </div>
      </header>

      <main id="conteudo">
        <section className="copa">
          <div className="wrap">
            <h1>
              Tem uma ideia?
              <br />
              Vamos plantar.
            </h1>
            <p>
              Desenvolvemos sites, sistemas web e aplicativos sob medida, que organizam processos e
              resolvem problemas reais com tecnologia.
            </p>
            <a className="button" href="#pedido">
              Solicitar um projeto
            </a>
            <Tree />
          </div>
        </section>

        <div className="pomar">
          <div className="spine" aria-hidden="true" />
          <div className="raiz" aria-hidden="true" />

          <section id="frutos">
            <div className="wrap">
              <h2 className="no-tronco">Nossos frutos</h2>
              <Cards projects={active} />
            </div>
          </section>

          <section id="amadurecendo" className="brotos">
            <div className="wrap">
              <h2 className="no-tronco">Ainda amadurecendo</h2>
              <p className="no-tronco">Projetos em desenvolvimento, ainda não publicados.</p>
              <Cards projects={unreleased} seed={1} />
            </div>
          </section>
        </div>

        <section id="encerrados" className="chao">
          <Ground />
          <div className="wrap">
            <h2>Frutos que nutriram a árvore</h2>
            <p>
              Nenhuma ideia se perde. O fruto cai, volta para a terra e alimenta o que cresce depois.
            </p>
            <Compost projects={projects} />
          </div>
        </section>

        <section id="nos" className="troncos">
          <div className="wrap">
            <h2>Dois troncos, uma árvore</h2>
            <p className="lead">
              A SoluctionTree foi fundada por Alehandro e Guilherme. O atendimento é feito diretamente por
              quem desenvolve o seu projeto.
            </p>
            <p className="nome">
              O “c” de Soluction é um desvio da grafia, meio proposital: remete a computação.
            </p>
            <ul className="people">
              {people.map((person) => (
                <li key={person.name} className={person.trunk} data-grow>
                  <span className="tronco" aria-hidden="true" />
                  <h3>{person.name}</h3>
                  <p>Sócio e desenvolvedor</p>
                  <p className="bio">{person.bio}</p>
                  <p className="experience">{person.experience}</p>
                  <p className="links">
                    <a href={person.linkedin} {...external} aria-label={`LinkedIn de ${person.name}`}>
                      <Icon name="linkedin" />
                      LinkedIn
                    </a>
                    <a href={whatsapp(person.whatsapp)} {...external} aria-label={`WhatsApp de ${person.name}`}>
                      <Icon name="whatsapp" />
                      WhatsApp
                    </a>
                    {person.email && (
                      <a href={`mailto:${person.email}`}>
                        <Icon name="email" />
                        {person.email}
                      </a>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <div className="night">
          <section id="como">
            <div className="wrap">
              <h2>Da semente à árvore</h2>
              <ol className="stages">
                {stages.map((stage) => (
                  <li key={stage.title} data-grow>
                    <Stage name={stage.drawing} />
                    <h3>{stage.title}</h3>
                    <p>{stage.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          <section id="pedido">
            <div className="wrap narrow">
              <h2>Vamos plantar a sua?</h2>
              <p className="lead">Descreva sua necessidade. Responderemos pelo email informado.</p>
              <div className="direto">
                <p>Prefere conversar direto? Chame no WhatsApp.</p>
                <p className="botoes">
                  {people.map((person) => (
                    <a className="button zap" key={person.whatsapp} href={whatsapp(person.whatsapp)} {...external}>
                      <Icon name="whatsapp" />
                      WhatsApp {person.name.split(" ")[0]}
                    </a>
                  ))}
                </p>
              </div>
              <PedidoForm siteKey={siteKey} email={email} />
            </div>
          </section>
        </div>
      </main>

      <footer>
        <div className="wrap">
          <a className="brand" href="#">
            <Logo dark />
          </a>
          <p className="links">
            {people.map((person) => (
              <a key={person.whatsapp} href={whatsapp(person.whatsapp)} {...external}>
                <Icon name="whatsapp" />
                WhatsApp {person.name.split(" ")[0]}
              </a>
            ))}
            <a href={`mailto:${email}`}>
              <Icon name="email" />
              {email}
            </a>
            <a href="mailto:soluctiontree@gmail.com">
              <Icon name="email" />
              soluctiontree@gmail.com
            </a>
            <a href={linkedin} {...external}>
              <Icon name="linkedin" />
              LinkedIn
            </a>
            <a href={github} {...external}>
              <Icon name="github" />
              GitHub
            </a>
          </p>
        </div>
      </footer>
      <Snap />
      <Grow />
    </>
  );
}
