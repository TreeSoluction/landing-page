// Para um projeto novo aparecer no site, basta acrescentar um item nesta lista.
export type Project = {
  id: string;
  name: string;
  by?: string;
  detail: string;
  links: { label: string; href: string }[];
  logo?: string; // arquivo em public/projetos; sem logo, o cartão mostra o fruto
  shot?: string; // tela do projeto no ar; com tela, ele ganha destaque
  since?: string; // quando começou (AAAA-MM ou AAAA-MM-DD). Define a ordem: troque aqui.
  ended?: boolean; // fruto que caiu e voltou para a terra
  became?: string; // id do projeto que nasceu desta ideia, quando houver
  destino?: string; // onde a ideia foi parar, quando não é um projeto nem a terra
  unreleased?: boolean;
};

export const projects: Project[] = [
  {
    id: "broto",
    since: "2026-12-07",
    logo: "/projetos/broto.svg",
    shot: "/projetos/broto-tela.webp",
    name: "Broto",
    by: "Alehandro",
    detail: "Plataforma que reúne links em uma única página, com painel de edição e organização.",
    links: [{ label: "Abrir o Broto", href: "https://broto.soluctiontree.com" }],
  },
  {
    id: "arrumo",
    since: "2026-10-07",
    logo: "/projetos/arrumo.svg",
    shot: "/projetos/arrumo-tela.webp",
    name: "Arrumo",
    by: "Alehandro",
    detail: "Sistema de gestão para salões de beleza, com agenda, atendimentos, financeiro, equipe e clientes.",
    links: [{ label: "Abrir o Arrumo", href: "https://arrumo.soluctiontree.com/" }],
  },
  {
    id: "ascende",
    since: "2026-12-29",
    logo: "/projetos/ascende.svg",
    shot: "/projetos/ascende-tela.webp",
    name: "Ascende",
    by: "Alehandro",
    detail: "Signo, mapa natal e tarô, na web e no Android, com cálculo próprio das posições planetárias a partir de dados da NASA. Conteúdo de entretenimento.",
    links: [{ label: "Abrir o Ascende", href: "https://ascende.soluctiontree.com/" }],
  },
  {
    id: "class-planner",
    since: "2026-12-21",
    logo: "/projetos/class-planner.png",
    shot: "/projetos/class-planner-tela.webp",
    name: "Class Planner",
    by: "Guilherme",
    detail: "Ferramenta para o planejamento de aulas e turmas.",
    links: [{ label: "Abrir o Class Planner", href: "https://meeting-scheduler-blue-sigma.vercel.app/" }],
  },
  {
    id: "project-study",
    since: "2026-10-20",
    logo: "/projetos/project-study.svg",
    shot: "/projetos/project-study-tela.webp",
    name: "Project Study",
    by: "Guilherme",
    detail: "Plataforma de estudos com planos, exercícios e correções.",
    links: [{ label: "Abrir o Project Study", href: "https://project-study-ui.vercel.app/" }],
  },
  {
    id: "brabos",
    since: "2026-10-24",
    logo: "/projetos/brabos.svg",
    shot: "/projetos/brabos-tela.webp",
    name: "Brabos Delivery",
    by: "Guilherme",
    detail: "Delivery próprio para hamburguerias, sem comissão, com cardápio em link exclusivo, pedidos em tempo real e relatórios financeiros.",
    links: [{ label: "Abrir o Brabos Delivery", href: "https://brabos-delivery-ui.vercel.app/" }],
  },
  {
    id: "navalha",
    since: "2026-10-24",
    logo: "/projetos/navalha.svg",
    shot: "/projetos/navalha-tela.webp",
    name: "Navalha",
    by: "Guilherme",
    detail: "Agendamento online para barbearias, com agenda diária de horários, clientes e valores.",
    links: [{ label: "Abrir a Navalha", href: "https://project-barber-ui.vercel.app/" }],
  },
  {
    id: "jade",
    since: "2026-07",
    shot: "/projetos/jade-tela.webp",
    logo: "/projetos/jade.svg",
    name: "Jade ORM",
    by: "Código aberto",
    detail: "ORM para Lua com schemas em arquivos .jade, SQL transparente, linha de comando (Esmeralda), linter e plugins.",
    links: [
      { label: "Código no GitHub", href: "https://github.com/Jade-ORM" },
      { label: "Documentação", href: "https://jade-docs.vercel.app" },
    ],
  },
  {
    id: "fisiotrack",
    since: "2026-06",
    logo: "/projetos/fisiotrack.svg",
    name: "FisioTrack",
    by: "Guilherme",
    detail: "Sistema de gestão para fisioterapeutas, com pacientes, tratamentos e sessões.",
    links: [],
    unreleased: true,
  },
  {
    id: "senha",
    since: "2025-11",
    name: "Minha Senha Vazou",
    by: "Guilherme",
    detail: "Verifica se uma senha já apareceu em vazamentos de dados.",
    links: [],
    unreleased: true,
  },
  {
    id: "termo",
    since: "2025-10",
    name: "Termo Duelo",
    by: "Alehandro",
    detail: "Jogo de palavras para disputar com outras pessoas em tempo real.",
    links: [],
    unreleased: true,
  },
  {
    id: "psi",
    since: "2024-09",
    logo: "/projetos/psi.png",
    name: "Psicologia Social",
    by: "Guilherme",
    detail: "Plataforma para psicólogos, com cadastro de profissionais e consultas.",
    links: [],
    unreleased: true,
  },
  {
    id: "crm",
    since: "2024-12",
    name: "CRM",
    by: "Alehandro",
    detail: "Atendimento por WhatsApp, com atendentes, setores e chamados.",
    links: [],
    unreleased: true,
  },
  // Encerrados. A ordem aqui é a ordem no desenho, do mais antigo ao mais novo.
  {
    id: "salon-calendar",
    name: "Salon Calendar",
    by: "Alehandro",
    detail: "Agenda para salões.",
    links: [],
    ended: true,
    became: "arrumo",
  },
  {
    id: "netchat",
    name: "NetChat",
    detail: "Não saiu do papel.",
    links: [],
    ended: true,
    became: "arrumo",
  },
  {
    id: "fnext",
    name: "FNext",
    detail: "Cadastro de donos e negócios.",
    links: [],
    ended: true,
    became: "nexo",
  },
  {
    id: "nexo",
    logo: "/projetos/nexo.png",
    name: "Nexo",
    by: "Alehandro",
    detail: "Plataforma que conectava profissionais e quem precisa de serviços, com perfis, publicações e conversas.",
    links: [],
    ended: true,
  },
  {
    id: "pmjm",
    name: "PMJM",
    detail: "Sistema de gestão pública para registrar ocorrências da cidade, como buracos e obras, e distribuir o trabalho entre as equipes.",
    links: [],
    ended: true,
  },
  {
    id: "agrotransparente",
    name: "Agrotransparente",
    detail: "A ideia cresceu em um projeto de outra pessoa.",
    links: [],
    ended: true,
    destino: "A semente cresceu no quintal de um amigo",
  },
];

/** Abre a conversa no WhatsApp com a primeira mensagem já escrita. Número só com dígitos, com DDI. */
export const whatsapp = (number: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent("Olá! Vim pelo site da SoluctionTree e quero conversar sobre um projeto.")}`;

export const people = [
  { name: "Alehandro S. Vidal", whatsapp: "5554999997564", experience: "Programador na ReactorModel desde 2023.", bio: "Desenvolvedor full stack. Em 2026 lançou o Arrumo e o Broto, do produto à infraestrutura. Trabalha com React, TypeScript, NestJS e .NET.", email: "alehandrosv.contato@gmail.com", trunk: "azul", linkedin: "https://www.linkedin.com/in/alehandrosv/" },
  { name: "Guilherme Mataveli Vianna", whatsapp: "5527998751326", experience: "Analista de Planning Analytics na Netpartners.", bio: "Engenheiro de software com experiência em Python, C#/.NET e JavaScript. Gosta de estudar fundamentos, como a construção de um banco de dados do zero.", email: "mataveli91@gmail.com", trunk: "violeta", linkedin: "https://www.linkedin.com/in/guilhermematavelivianna/" },
];

export const stages = [
  { drawing: "semente", title: "Semente", text: "Entendemos sua necessidade e apresentamos uma proposta com escopo, prazo e investimento." },
  { drawing: "broto", title: "Broto", text: "Entregamos uma primeira versão funcional logo no início, que evolui a partir da sua avaliação." },
  { drawing: "arvore", title: "Árvore", text: "Publicamos a solução, orientamos o uso e acompanhamos sua evolução." },
] as const;

export const projectTypes = ["Site", "Sistema web", "Aplicativo", "Outro"] as const;
export const aiChoices = ["Pode usar", "Prefiro que não usem", "Indiferente"] as const;
