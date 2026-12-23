// Single source of truth for portfolio content. Every entry comes from the
// current site, the CV, the public GitHub READMEs or the owner's briefings —
// never invent roles, results, certifications or tool proficiency here.

import { MEDIA } from "./media";

export const PROFILE = {
  name: "Camilli Fidelis",
  email: "cfidelisg@gmail.com",
  github: "https://github.com/camillifidelis",
  linkedin: "https://www.linkedin.com/in/camilli-fidelis",
  formEndpoint: "https://formspree.io/f/xrepzovp",
} as const;

export const NAV_ITEMS = [
  { id: "sobre", label: "Sobre mim" },
  { id: "trajetoria", label: "Trajetória" },
  { id: "competencias", label: "Competências" },
  { id: "projetos", label: "Projetos" },
  { id: "contato", label: "Contato" },
] as const;

export type TrajectoryIcon = "graduation" | "certificate" | "briefcase" | "kanban" | "monitor" | "robot";

export interface TrajectoryItem {
  period: string;
  title: string;
  org: string;
  description: string;
  icon: TrajectoryIcon;
  /** Competências transferíveis com evidência no material existente. */
  skills?: string[];
  link?: { href: string; label: string };
  certificate?: { href: string; filename: string };
}

export interface TrajectoryGroup {
  id: string;
  label: string;
  items: TrajectoryItem[];
}

// To add a new course, push an item to the "complementar" group — the layout adapts.
export const TRAJECTORY: TrajectoryGroup[] = [
  {
    id: "academica",
    label: "Formação acadêmica",
    items: [
      {
        period: "Graduação concluída",
        title: "Sistemas de Informação",
        org: "UFRRJ — Universidade Federal Rural do Rio de Janeiro",
        description:
          "Base multidisciplinar em programação, banco de dados, engenharia de software e análise de sistemas, que une visão técnica e compreensão de processos.",
        icon: "graduation",
      },
    ],
  },
  {
    id: "complementar",
    label: "Formação complementar",
    items: [
      {
        period: "Dez 2026 · 40h",
        title: "Gerenciamento de Projetos na Prática",
        org: "Enap — Escola Nacional de Administração Pública",
        description:
          "Capacitação em fundamentos e práticas de gerenciamento de projetos, alinhada ao meu direcionamento profissional.",
        icon: "certificate",
        link: { href: "https://www.escolavirtual.gov.br/documentos/validacao", label: "Validar certificado na EV.G" },
        certificate: {
          href: MEDIA.certificates.projectManagement,
          filename: "Certificado-Gerenciamento-de-Projetos-Camilli-Fidelis.pdf",
        },
      },
      {
        period: "22 dez 2026",
        title: "Scrum Fundamentals Certified",
        org: "SCRUMstudy",
        description: "Certificação em fundamentos do Scrum, com a designação SFC™.",
        icon: "certificate",
        certificate: {
          href: MEDIA.certificates.scrum,
          filename: "Certificado-Scrum-Fundamentals-Camilli-Fidelis.pdf",
        },
      },
      {
        period: "22 dez 2026",
        title: "Business Analysis Fundamentals Certified",
        org: "BALearning",
        description: "Certificação em fundamentos de análise de negócios, com a designação BAFC.",
        icon: "certificate",
        certificate: {
          href: MEDIA.certificates.businessAnalysis,
          filename: "Certificado-Business-Analysis-Camilli-Fidelis.pdf",
        },
      },
    ],
  },
  {
    id: "experiencia",
    label: "Experiência e projetos acadêmicos",
    items: [
      {
        period: "Atual",
        title: "Instrutora de Programação e Robótica",
        org: "SuperGeeks",
        description: "Condução de aulas de programação e robótica, explicando conceitos técnicos de forma clara.",
        icon: "robot",
        skills: ["Comunicação", "Organização de atividades"],
      },
      {
        period: "2026 — Atual",
        title: "Monitora de T.I.",
        org: "Treina Mais",
        description:
          "Suporte aos alunos em informática e programação, configuração de softwares e resolução de problemas técnicos.",
        icon: "monitor",
        skills: ["Resolução de problemas", "Atendimento a demandas"],
      },
      {
        period: "2024",
        title: "Gestão de projeto acadêmico",
        org: "Sistema de reservas hoteleiras — UFRRJ",
        description:
          "Liderança da equipe em um projeto acadêmico, com organização de cronograma e modelagem UML do sistema.",
        icon: "kanban",
        skills: ["Cronograma", "Modelagem UML", "Coordenação de equipe"],
      },
      {
        period: "2022 — 2023",
        title: "Assessora de Projetos na Empresa Júnior",
        org: "Signal Jr.",
        description:
          "Participação em projetos para clientes reais, com levantamento de requisitos, documentação e alinhamento de entregas.",
        icon: "briefcase",
        skills: ["Requisitos", "Documentação", "Alinhamento com clientes"],
      },
    ],
  },
];

export type CompetencyLevel = "conhecimento" | "utilizada" | "aprendizado";

export interface CompetencyGroup {
  code: string;
  label: string;
  description: string;
  items: { name: string; level: CompetencyLevel }[];
}

export const COMPETENCY_LEVELS: Record<CompetencyLevel, string> = {
  conhecimento: "Conhecimento",
  utilizada: "Ferramenta utilizada",
  aprendizado: "Em aprendizado",
};

const k = (name: string) => ({ name, level: "conhecimento" as const });

export const COMPETENCIES: CompetencyGroup[] = [
  {
    code: "01",
    label: "Gestão e organização de projetos",
    description: "Temas estudados e praticados na formação e na capacitação em gerenciamento de projetos.",
    items: [
      k("Fundamentos de Gerenciamento de Projetos"),
      k("Planejamento de projetos"),
      k("Organização de atividades e entregas"),
      k("Definição e acompanhamento de objetivos"),
      k("Gestão de escopo"),
      k("Cronogramas"),
      k("Acompanhamento de tarefas"),
      k("Comunicação com stakeholders"),
      k("Identificação de riscos"),
      k("Monitoramento de resultados"),
    ],
  },
  {
    code: "02",
    label: "Metodologias e abordagens",
    description: "Abordagens que conheço e que orientam meu modo de organizar o trabalho.",
    items: [
      k("Metodologias ágeis"),
      k("Scrum"),
      k("Kanban"),
      k("Gestão tradicional (preditiva)"),
      k("Abordagens híbridas"),
    ],
  },
  {
    code: "03",
    label: "Ferramentas de gestão",
    description: "Separadas entre as que já utilizei e as que estou aprendendo.",
    items: [
      { name: "Excel", level: "utilizada" },
      { name: "Power BI", level: "utilizada" },
      { name: "Git & GitHub", level: "utilizada" },
      { name: "Miro", level: "utilizada" },
      { name: "Trello", level: "utilizada" },
      { name: "Jira", level: "utilizada" },
      { name: "Notion", level: "utilizada" },
      { name: "Google Sheets", level: "utilizada" },
      { name: "Microsoft Planner", level: "aprendizado" },
      { name: "Microsoft Project", level: "aprendizado" },
      { name: "Azure DevOps", level: "aprendizado" },
    ],
  },
];

export interface Contribution {
  title: string;
  description: string;
  icon: "plan" | "track" | "people" | "tech";
}

export const CONTRIBUTIONS: Contribution[] = [
  {
    title: "Planejamento e organização",
    description:
      "Interesse em estruturar atividades, organizar demandas e contribuir para que os objetivos do projeto sejam acompanhados com clareza.",
    icon: "plan",
  },
  {
    title: "Acompanhamento de projetos",
    description:
      "Interesse em acompanhar atividades, prazos, entregas e indicadores, apoiando uma execução organizada.",
    icon: "track",
  },
  {
    title: "Comunicação e colaboração",
    description:
      "Valorizo o alinhamento entre pessoas, áreas e objetivos — algo que pratico ao explicar tecnologia em sala de aula e ao atender demandas de alunos.",
    icon: "people",
  },
  {
    title: "Visão tecnológica",
    description:
      "A formação em Sistemas de Informação me dá base para compreender processos, sistemas, desenvolvimento de software e os desafios de projetos de tecnologia.",
    icon: "tech",
  },
];

export interface Project {
  slug: string;
  number: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  tech: string[];
  github: string;
  demo?: string;
  detail: {
    objective: string;
    features: string[];
    structure: string[];
    context: string;
  };
}

export const PROJECTS: Project[] = [
  {
    slug: "todolist-java",
    number: "01",
    title: "API REST — To-do List com Autenticação",
    category: "API REST · Segurança",
    description:
      "API REST para gerenciamento de tarefas desenvolvida com Java 21 e Spring Boot. O projeto inclui autenticação via Basic Auth, criptografia de senhas com BCrypt, containerização com Docker e deploy em ambiente cloud. Permite operações completas de CRUD com foco em segurança e organização.",
    highlights: ["Regras de negócio e validações", "Controle de acesso por usuário", "Entrega em produção"],
    tech: ["Java 21", "Spring Boot", "Docker", "BCrypt", "Basic Auth", "Render"],
    github: "https://github.com/camillifidelis/todolist-java",
    demo: "https://todolist-java-fnic.onrender.com",
    detail: {
      objective:
        "Construir uma API de tarefas com foco em segurança, persistência e boas práticas, pronta para rodar em container e em produção.",
      features: [
        "CRUD completo de tarefas com associação por usuário",
        "Controle de acesso por autenticação Basic Auth",
        "Isolamento de dados: cada usuário acessa apenas suas tarefas",
        "Validações de negócio para datas e consistência dos dados",
        "Criptografia de senha com BCrypt",
      ],
      structure: [
        "Java 21 · Spring Boot · Spring Data JPA · Spring Security",
        "H2 Database (em memória, para desenvolvimento e testes)",
        "Dockerfile na raiz e deploy automatizado no Render",
        "Endpoints: POST /users · POST /tasks · GET /tasks · PUT /tasks/{id}",
      ],
      context: "Desenvolvido durante o evento Next Level Week (NLW) da Rocketseat.",
    },
  },
  {
    slug: "workshop-springboot4-jpa",
    number: "02",
    title: "API REST — Pedidos e Usuários",
    category: "API REST · ORM",
    description:
      "API REST desenvolvida com Spring Boot e JPA, focada no gerenciamento de pedidos, usuários, produtos e categorias. Implementa operações de CRUD, relacionamento entre entidades e persistência com banco de dados relacional.",
    highlights: ["Modelagem do domínio", "Organização em camadas", "Testes de requisições"],
    tech: ["Spring Boot", "JPA", "Hibernate", "H2"],
    github: "https://github.com/camillifidelis/workshop-springboot4-jpa",
    detail: {
      objective:
        "Praticar mapeamento objeto-relacional com JPA, tratando associações entre entidades e operações CRUD completas.",
      features: [
        "Modelo de domínio com entidades, associações e coleções",
        "Mapeamento objeto-relacional com JPA/Hibernate",
        "Busca, inserção, atualização e deleção de recursos",
        "Tratamento de exceções customizado",
        "Seed automático do banco de dados",
      ],
      structure: [
        "Camadas Resource/Controller, Service e Repository",
        "H2 em memória no perfil de testes; suporte a PostgreSQL",
        "Recursos: Users, Orders, Categories e Products",
        "Testes de requisições com Postman",
      ],
      context:
        "Projeto guiado do curso Java Completo (Udemy), com orientação do professor Nelio Alves.",
    },
  },
  {
    slug: "cami-projeto-mongo",
    number: "03",
    title: "API REST — Autores, Posts e Comentários",
    category: "API REST · NoSQL",
    description:
      "API REST desenvolvida com Spring Boot e MongoDB para gerenciamento de autores, posts e comentários. Inclui operações de CRUD e testes de requisições utilizando Postman.",
    highlights: ["Modelagem de entidades", "Organização da API", "Testes de requisições"],
    tech: ["Spring Boot", "MongoDB", "Postman"],
    github: "https://github.com/camillifidelis/cami-projeto-mongo",
    detail: {
      objective:
        "Praticar integração com banco NoSQL e operações CRUD via API REST.",
      features: [
        "Operações CRUD via API REST (GET, POST, PUT, DELETE)",
        "Persistência de dados em MongoDB",
        "Gerenciamento de autores, posts e comentários",
      ],
      structure: [
        "Camadas controller, service e repository",
        "Spring Data MongoDB",
        "Testes de endpoints com Postman",
      ],
      context:
        "Projeto guiado do curso Java Completo (Udemy), com orientação do professor Nelio Alves.",
    },
  },
];

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon/icons";

export interface StackItem {
  name: string;
  icon: string;
  local?: "excel" | "word" | "powerpoint" | "powerbi";
  invertInDark?: boolean;
}

export interface StackGroup {
  label: string;
  code: string;
  items: StackItem[];
}

export const STACK: StackGroup[] = [
  {
    label: "Backend",
    code: "01",
    items: [
      { name: "Java", icon: `${DEVICON}/java/java-original.svg` },
      { name: "Spring Boot", icon: `${DEVICON}/spring/spring-original.svg` },
      { name: "APIs REST", icon: "api" },
      { name: "SQL", icon: "sql" },
    ],
  },
  {
    label: "Banco de dados",
    code: "02",
    items: [
      { name: "MySQL", icon: `${DEVICON}/mysql/mysql-original.svg` },
      { name: "MongoDB", icon: `${DEVICON}/mongodb/mongodb-original.svg` },
    ],
  },
  {
    label: "Linguagens & Frontend",
    code: "03",
    items: [
      { name: "C", icon: `${DEVICON}/c/c-original.svg` },
      { name: "JavaScript", icon: `${DEVICON}/javascript/javascript-original.svg` },
      { name: "HTML5", icon: `${DEVICON}/html5/html5-original.svg` },
      { name: "CSS3", icon: `${DEVICON}/css3/css3-original.svg` },
    ],
  },
  {
    label: "Ferramentas",
    code: "04",
    items: [
      { name: "Git", icon: `${DEVICON}/git/git-original.svg` },
      { name: "GitHub", icon: `${DEVICON}/github/github-original.svg`, invertInDark: true },
      { name: "Docker", icon: `${DEVICON}/docker/docker-original.svg` },
      { name: "Postman", icon: `${DEVICON}/postman/postman-original.svg` },
    ],
  },
  {
    label: "Outras ferramentas",
    code: "05",
    items: [
      { name: "Excel", icon: "", local: "excel" },
      { name: "Word", icon: "", local: "word" },
      { name: "PowerPoint", icon: "", local: "powerpoint" },
      { name: "Power BI", icon: "", local: "powerbi" },
    ],
  },
];
