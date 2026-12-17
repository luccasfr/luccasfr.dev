import type { Locale } from "./locale";

const shared = {
  github: "GitHub",
  company: "JeraSoft",
  city: "São Paulo, BR",
  languages: ["Delphi", "PHP", "TypeScript", "Python", "Rust"],
  portuguese: "Português (Brasil)",
  english: "English",
  shortcut: "Ctrl K",
  ascii: "ASCII",
};

const ptBR = {
  ...shared,
  meta: {
    title: "Lucas Ferreira, engenheiro full-stack",
    description:
      "Lucas Ferreira (luccasfr): engenheiro full-stack e sócio da JeraSoft. Delphi, PHP, TypeScript, Python e Rust.",
  },
  header: {
    skip: "Pular para o conteúdo",
    menu: "Navegação",
    searchLabel: "Buscar no site",
    language: "Switch to English",
    languageShort: "EN",
  },
  theme: {
    toggle: "Alternar tema",
    dark: "Escuro",
    light: "Claro",
    system: "Sistema",
  },
  hero: {
    dotsAlt: "Retrato de Lucas Ferreira em pontos",
    dots: "Pontos",
    switchPortrait: "Alternar entre pontos e ASCII",
    portraitAlt: "Retrato de Lucas Ferreira desenhado em caracteres ASCII",
    role: "engenheiro full-stack",
    introBefore: "Sou sócio da",
    introAfter: "e escrevo software que precisa rodar todo dia, do Delphi ao Rust. No tempo livre, crio meus próprios produtos.",
    work: "Ver projetos",
    email: "E-mail",
  },
  work: {
    title: "Projetos",
    intro: "Produtos próprios e open source",
    projects: {
      telyo: {
        what: "Salas privadas para jogar e assistir junto, com transmissão de tela.",
        relation: "Produto próprio, em beta fechado",
      },
      "repo-save-editor": {
        what: "Editor web de saves do jogo R.E.P.O.",
        relation: "Open source, 70 estrelas",
      },
      "acbrlib-forge": {
        what: "Compila e testa a ACBrLib ConsoleMT para várias plataformas a partir de revisões do SVN oficial do ACBr.",
        relation: "Open source, licença MIT",
      },
    },
    site: "Visitar site",
    code: "Código no GitHub",
  },
  stack: {
    title: "Stack",
    intro: "O que uso no dia a dia. Do legado em Delphi e Firebird ao desktop em Tauri.",
    rows: [
      { area: "linguagens", items: "TypeScript, Rust, Delphi, PHP, Python, SQL" },
      { area: "front-end", items: "React 19, Next.js, TanStack Router, Tailwind, shadcn/ui" },
      { area: "back-end e dados", items: "Bun, Fastify, tRPC, Zod, Drizzle, Prisma, PostgreSQL, Firebird" },
      { area: "desktop e mobile", items: "Tauri 2, Electron, Delphi FMX e VCL, React Native" },
    ],
  },
  openSource: {
    title: "Open source",
    descriptions: {
      "repo-save-editor": "Editor de saves do R.E.P.O",
      "acbrlib-forge": "Compila e testa a ACBrLib para Windows, Linux e macOS",
      "electron-boilerplate": "Electron com rotas por arquivo, Tailwind e shadcn/ui",
      "fastify-boilerplate": "API com Fastify, Zod e Prisma, documentada sozinha",
    },
    stars: "estrelas",
  },
  contact: {
    title: "Contato",
    intro: "Produto novo, migração de legado ou integração. Escreve que eu respondo.",
    copy: "Copiar e-mail",
    copied: "E-mail copiado",
    copyError: "Não foi possível copiar. Selecione o endereço para copiar manualmente.",
  },
  footer: {
    madeWith: "feito com bun, vite, tanstack router, tailwind e shadcn/ui",
    backToTop: "Voltar ao topo",
  },
  palette: {
    title: "Paleta de comandos",
    description: "Navegue pela página ou abra links",
    placeholder: "Ir para, abrir, copiar…",
    empty: "Nada encontrado. Tente “telyo”.",
    goTo: "Ir para",
    projects: "Projetos",
    links: "Links",
    copyEmail: "Copiar e-mail",
    theme: "Tema",
    language: "Idioma",
    sections: {
      trabalhos: "Projetos",
      "open-source": "Open source",
      stack: "Stack",
      contato: "Contato",
    },
  },
};

export type Messages = typeof ptBR;

const enUS: Messages = {
  ...shared,
  meta: {
    title: "Lucas Ferreira, full-stack engineer",
    description:
      "Lucas Ferreira (luccasfr): full-stack engineer and partner at JeraSoft. Delphi, PHP, TypeScript, Python and Rust.",
  },
  header: {
    skip: "Skip to content",
    menu: "Navigation",
    searchLabel: "Search the site",
    language: "Mudar para português",
    languageShort: "PT",
  },
  theme: {
    toggle: "Toggle theme",
    dark: "Dark",
    light: "Light",
    system: "System",
  },
  hero: {
    dotsAlt: "Dot matrix portrait of Lucas Ferreira",
    dots: "Dots",
    switchPortrait: "Switch between dots and ASCII",
    portraitAlt: "Portrait of Lucas Ferreira drawn in ASCII characters",
    role: "full-stack engineer",
    introBefore: "I'm a partner at",
    introAfter: "and I write software that has to run every day, from Delphi to Rust. In my spare time, I build my own products.",
    work: "View projects",
    email: "Email",
  },
  work: {
    title: "Projects",
    intro: "Personal and open source projects",
    projects: {
      telyo: {
        what: "Private rooms to play and watch together, with screen sharing.",
        relation: "My own product, in closed beta",
      },
      "repo-save-editor": {
        what: "Web editor for R.E.P.O game saves.",
        relation: "Open source, 70 stars",
      },
      "acbrlib-forge": {
        what: "Builds and tests ACBrLib ConsoleMT for multiple platforms from official ACBr SVN revisions.",
        relation: "Open source, MIT license",
      },
    },
    site: "Visit site",
    code: "Code on GitHub",
  },
  stack: {
    title: "Stack",
    intro: "What I use day to day. From legacy Delphi and Firebird to desktop apps in Tauri.",
    rows: [
      { area: "languages", items: "TypeScript, Rust, Delphi, PHP, Python, SQL" },
      { area: "front-end", items: "React 19, Next.js, TanStack Router, Tailwind, shadcn/ui" },
      { area: "back-end and data", items: "Bun, Fastify, tRPC, Zod, Drizzle, Prisma, PostgreSQL, Firebird" },
      { area: "desktop and mobile", items: "Tauri 2, Electron, Delphi FMX and VCL, React Native" },
    ],
  },
  openSource: {
    title: "Open source",
    descriptions: {
      "repo-save-editor": "Save editor for R.E.P.O",
      "acbrlib-forge": "Builds and tests ACBrLib for Windows, Linux, and macOS",
      "electron-boilerplate": "Electron with file-based routing, Tailwind and shadcn/ui",
      "fastify-boilerplate": "API with Fastify, Zod and Prisma, self-documenting",
    },
    stars: "stars",
  },
  contact: {
    title: "Contact",
    intro: "A new product, a legacy migration or an integration. Write and I'll answer.",
    copy: "Copy email",
    copied: "Email copied",
    copyError: "Couldn’t copy. Select the address to copy it manually.",
  },
  footer: {
    madeWith: "made with bun, vite, tanstack router, tailwind and shadcn/ui",
    backToTop: "Back to top",
  },
  palette: {
    title: "Command palette",
    description: "Move around the page or open links",
    placeholder: "Go to, open, copy…",
    empty: "Nothing found. Try “telyo”.",
    goTo: "Go to",
    projects: "Projects",
    links: "Links",
    copyEmail: "Copy email",
    theme: "Theme",
    language: "Language",
    sections: {
      trabalhos: "Projects",
      "open-source": "Open source",
      stack: "Stack",
      contato: "Contact",
    },
  },
};

export const messages: Record<Locale, Messages> = {
  "pt-BR": ptBR,
  "en-US": enUS,
};
