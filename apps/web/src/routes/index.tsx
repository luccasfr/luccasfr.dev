import { Button, buttonVariants } from "@luccasfr/ui/components/button";
import { cn } from "@luccasfr/ui/lib/utils";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUp, ArrowUpRight, Copy, Mail, Star, Terminal } from "lucide-react";

import { ProjectArt } from "@/components/project-art";
import { Portrait } from "@/components/portrait";
import { ScrambleText } from "@/components/scramble-text";
import { useI18n } from "@/i18n/locale";
import { copyEmail } from "@/lib/copy-email";
import { linkHost, openSource, profile, projects, type Project } from "@/lib/content";

export const Route = createFileRoute("/")({
  component: HomeComponent,
});

const container = "mx-auto w-full max-w-page px-5 sm:px-10 lg:px-16";
const invertLink =
  "underline decoration-1 underline-offset-4 transition-colors hover:bg-foreground hover:text-background hover:no-underline";

function HomeComponent() {
  return (
    <>
      <main id="main">
        <Hero />
        <Languages />
        <WorkIndex />
        <Stack />
        <OpenSource />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

/* ───────────────────────── hero ───────────────────────── */

function Hero() {
  const { t } = useI18n();
  const [first, last] = profile.name.split(" ");
  return (
    <section className={cn(container, "grid items-center gap-12 py-12 sm:py-16 md:grid-cols-[1.3fr_1fr] md:gap-10 lg:gap-16 lg:py-14 xl:py-16")}>
      <div className="@container min-w-0">
        <p className="flex items-center gap-3 text-xs font-medium tracking-widest uppercase sm:text-sm">
          <Terminal aria-hidden className="size-5" strokeWidth={2.5} />
          {t.hero.role}
        </p>
        <h1 className="mt-6 font-display text-name font-black uppercase sm:mt-8">
          <ScrambleText text={first} autoplay delay={80} className="block" />
          <span className="flex items-center">
            <ScrambleText text={last} autoplay delay={240} />
            <span aria-hidden className="ml-[0.04em] h-[0.7em] w-[0.18em] shrink-0 translate-y-[0.03em] bg-foreground motion-safe:animate-blink" />
          </span>
        </h1>
        <p className="mt-6 max-w-[51ch] text-sm/relaxed text-pretty text-foreground/75 sm:text-base/relaxed lg:mt-8">
          {t.hero.introBefore}{" "}
          <a href={profile.jerasoft} target="_blank" rel="noreferrer" className={cn(invertLink, "text-foreground")}>
            {t.company}
          </a>{" "}
          {t.hero.introAfter}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-2 @max-[305px]:gap-1 @md:gap-4 lg:mt-9">
          <a href="#trabalhos" className={cn(buttonVariants({ size: "lg" }), "gap-3 px-3 text-xs @max-[305px]:gap-2 @max-[305px]:px-2 hover:border-foreground hover:bg-background hover:text-foreground @md:gap-5 @md:px-5 @md:text-sm")}>
            {t.hero.work}
            <ArrowDown className="size-4 motion-safe:transition-transform motion-safe:group-hover/button:translate-y-0.5" />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className={cn(buttonVariants({ size: "lg", variant: "outline" }), "border-foreground/35 px-3 text-xs @max-[305px]:px-2 @md:px-5 @md:text-sm")}
          >
            {t.github}
            <ArrowUpRight />
          </a>
          <a
            href={`mailto:${profile.email}`}
            className={cn(buttonVariants({ size: "lg", variant: "ghost" }), "px-2 text-xs hover:bg-foreground hover:text-background @md:px-3 @md:text-sm")}
          >
            <Mail />
            <span className="@max-[330px]:sr-only">{t.hero.email}</span>
          </a>
        </div>
      </div>
      <Portrait />
    </section>
  );
}

/* ───────────────────── títulos de seção ───────────────────── */

function SectionTitle({ id, title, count }: { id: string; title: string; count?: number }) {
  return (
    <h2 id={id} className="flex items-start gap-3">
      <ScrambleText key={title} text={title} replayOnHover className="font-display text-section font-black uppercase" />
      {count !== undefined && (
        <span className="text-xs font-medium text-foreground/60 tabular-nums sm:text-sm">
          [{String(count).padStart(2, "0")}]
        </span>
      )}
    </h2>
  );
}

/* ───────────────────────── trabalho ───────────────────────── */

function WorkIndex() {
  const { t } = useI18n();
  return (
    <section className={cn(container, "py-14 sm:py-20")}>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-3 sm:mb-10">
        <SectionTitle id="trabalhos" title={t.work.title} count={projects.length} />
        <p className="text-sm text-foreground/70">{t.work.intro}</p>
      </div>
      <ol className="divide-y border-y">
        {projects.map((project) => (
          <WorkRow key={project.id} project={project} />
        ))}
      </ol>
    </section>
  );
}

function WorkRow({ project }: { project: Project }) {
  const { t } = useI18n();
  const copy = t.work.projects[project.id];
  return (
    <li
      id={project.id}
      className="group grid items-center gap-x-8 gap-y-4 py-7 sm:grid-cols-[1fr_2fr] sm:py-8 lg:grid-cols-[1fr_2fr_auto] lg:gap-x-12"
    >
      <ProjectArt project={project} />
      <div>
        <p className="mb-2 text-xs text-foreground/65">{copy.relation}</p>
        <h3 className="text-2xl font-medium tracking-tight sm:text-3xl">{project.name}</h3>
        <p className="mt-2 max-w-[55ch] text-sm/relaxed text-pretty text-foreground/75">{copy.what}</p>
      </div>
      <div className="flex flex-wrap gap-2 sm:col-start-2 lg:col-auto lg:w-44 lg:flex-col lg:items-end">
        {project.links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${link.kind === "site" ? t.work.site : t.work.code} · ${project.name}${link.kind === "site" ? ` · ${linkHost(link.href)}` : ""}`}
            className={cn(buttonVariants({ variant: "outline" }), "h-10 gap-3 border-foreground/30 px-4")}
          >
            {link.kind === "site" ? t.work.site : t.work.code}
            <ArrowUpRight />
          </a>
        ))}
      </div>
    </li>
  );
}

/* ───────────────────── faixa de linguagens ───────────────────── */

function Languages() {
  const { t } = useI18n();
  const items = [...t.languages, ...t.languages, ...t.languages];
  return (
    <div className="group overflow-hidden border-y py-5 sm:py-6">
      <p className="px-5 text-center font-display text-2xl font-black uppercase motion-safe:sr-only sm:text-4xl">
        {t.languages.join(" · ")}
      </p>
      <div aria-hidden className="flex w-max items-center font-display text-3xl font-black uppercase motion-safe:animate-marquee motion-reduce:hidden group-hover:[animation-play-state:paused] sm:text-4xl lg:text-5xl">
        {[...items, ...items].map((item, index) => (
          <span key={index} className="flex items-center gap-8 pr-8 sm:gap-14 sm:pr-14">
            {item}
            <svg viewBox="0 0 18 18" fill="currentColor" className="size-4 text-foreground/60 sm:size-5">
              <path d="M8 0h2v6h2V4h2V2h2v2h-2v2h-2v2h6v2h-6v2h2v2h2v2h-2v-2h-2v-2h-2v6H8v-6H6v2H4v2H2v-2h2v-2h2v-2H0V8h6V6H4V4H2V2h2v2h2v2h2z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}

/* ───────────────────────── stack ───────────────────────── */

const splitSection = "grid gap-8 lg:grid-cols-[2fr_3fr] lg:gap-14";
const sectionCopy = "mt-4 max-w-[42ch] text-sm/relaxed text-pretty text-foreground/70";
const interactiveRow = "transition-colors hover:bg-foreground hover:text-background";

function Stack() {
  const { t } = useI18n();
  return (
    <section className={cn(container, splitSection, "pb-16 sm:pb-24")}>
      <div>
        <SectionTitle id="stack" title={t.stack.title} />
        <p className={sectionCopy}>{t.stack.intro}</p>
      </div>
      <dl className="divide-y border-y">
        {t.stack.rows.map((row) => (
          <div key={row.area} className={cn(interactiveRow, "grid items-baseline gap-2 px-2 py-5 sm:grid-cols-[10rem_1fr] sm:gap-6")}>
            <dt className="text-xs opacity-70">{row.area}</dt>
            <dd>{row.items}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

function OpenSource() {
  const { t } = useI18n();
  return (
    <section className={cn(container, splitSection, "pb-16 sm:pb-24")}>
      <div>
        <SectionTitle id="open-source" title={t.openSource.title} count={openSource.length} />
        <a href={profile.github} target="_blank" rel="noreferrer" className={cn(invertLink, "mt-5 inline-flex items-center gap-2 text-sm")}>
          {t.github}
          <ArrowUpRight className="size-4" />
        </a>
      </div>
      <ul className="divide-y border-y">
        {openSource.map((repo) => (
          <li key={repo.name}>
            <a
              href={repo.url}
              target="_blank"
              rel="noreferrer"
              className={cn(interactiveRow, "flex items-center justify-between gap-3 px-2 py-5")}
            >
              <span>
                <span className="block font-medium sm:text-base">{repo.name}</span>
                <span className="mt-1 block text-xs/relaxed opacity-70 sm:text-sm">{t.openSource.descriptions[repo.name]}</span>
              </span>
              <span className="flex items-center gap-2 text-sm tabular-nums">
                <Star aria-hidden className="size-4" />
                {repo.stars} <span className="sr-only">{t.openSource.stars}</span>
                <ArrowUpRight className="ml-4 hidden size-5 sm:block" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Contact() {
  const { t } = useI18n();
  return (
    <section className={cn(container, "@container pb-16 sm:pb-24")}>
      <div className="border-t pt-12 sm:pt-16">
        <SectionTitle id="contato" title={t.contact.title} />
        <p className={cn(sectionCopy, "max-w-prose")}>{t.contact.intro}</p>
      </div>
      <a
        href={`mailto:${profile.email}`}
        className={cn(interactiveRow, "my-7 flex w-fit items-center gap-2 py-1 text-[5cqw] leading-tight font-medium tracking-tight sm:my-10 sm:gap-5")}
      >
        {profile.email}
        <ArrowUpRight strokeWidth={1.5} className="size-[1em]" />
      </a>
      <div className="flex flex-wrap gap-2 sm:gap-4">
        <Button size="lg" className="gap-3 px-3 text-xs hover:border-foreground sm:px-4 sm:text-sm hover:bg-background hover:text-foreground" onClick={() => copyEmail(t.contact)}>
          <Copy />
          {t.contact.copy}
        </Button>
        <a
          href={profile.github}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ size: "lg", variant: "outline" }), "border-foreground/35 px-3 text-xs sm:px-4 sm:text-sm")}
        >
          {t.github}
          <ArrowUpRight />
        </a>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t">
      <div className={cn(container, "flex flex-wrap items-center justify-between gap-4 py-7 text-xs text-foreground/70")}>
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <p className="order-last w-full lg:order-none lg:w-auto">{t.footer.madeWith}</p>
        <a href="#top" className={cn(interactiveRow, "inline-flex items-center gap-2 py-1 text-foreground")}>
          {t.footer.backToTop}
          <ArrowUp className="size-4" />
        </a>
      </div>
    </footer>
  );
}
