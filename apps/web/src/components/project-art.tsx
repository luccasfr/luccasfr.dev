import type { Project } from "@/lib/content";

const illustrations = {
  telyo: (
    <>
      <path fillRule="evenodd" d="M6 4h20v1h2v2h1v14h-1v2h-2v1H15v1h-2v2h-2v1H8v-4H6v-1H4v-2H3V7h1V5h2zm0 2v1H5v14h1v1h4v4h1v-1h1v-1h1v-1h1v-1h12v-1h1V7h-1V6z" />
      <path d="M13 9h2v1h2v1h2v1h2v1h2v2h-2v1h-2v1h-2v1h-2v1h-2z" />
      <path opacity=".45" d="M6 8h1v11H6zM7 19h2v1H7zM8 7h2v1H8z" />
    </>
  ),
  "repo-save-editor": (
    <>
      <path fillRule="evenodd" d="M4 3h20v1h1v1h1v1h1v1h1v1h1v20h-1v1H4v-1H3V4h1zm5 2v9h14V5zm-1 13v9h16v-9zM5 25v2h1v-2zm21 0v2h1v-2z" />
      <path d="M18 6h3v7h-3zM10 20h12v1H10zm0 3h8v1h-8z" />
      <path opacity=".45" d="M10 5h6v8h-6zm15 10h2v1h-2z" />
    </>
  ),
  "acbrlib-forge": (
    <>
      <path d="M14 2h4v1h2v1h2v1h2v1h2v1h2v1h2v2h-2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-4v-1h-2v-1h-2v-1H8v-1H6v-1H4v-1H2V8h2V7h2V6h2V5h2V4h2V3h2z" />
      <path d="M2 12h2v1h2v1h2v1h2v1h2v1h2v1h1v12h-1v-1h-2v-1h-2v-1H8v-1H6v-1H4v-1H2z" opacity=".55" />
      <path fillRule="evenodd" d="M30 12v12h-2v1h-2v1h-2v1h-2v1h-2v1h-2v1h-1V18h1v-1h2v-1h2v-1h2v-1h2v-1h2v-1zm-2 3h-1v1h-2v1h-2v1h-2v1h-2v8h1v-1h2v-1h2v-1h2v-1h2z" />
      <path d="M16 6h2v1h2v1h2v1h-2v1h-2v1h-2v1h-2v-1h-2v-1h-2V9h2V8h2V7h2z" className="fill-background" />
    </>
  ),
};

export function ProjectArt({ project }: { project: Project }) {
  return (
    <div aria-hidden className="relative grid h-40 place-items-center overflow-hidden border sm:row-span-2 lg:row-span-1">
      <div className="absolute inset-0 bg-[radial-gradient(currentColor_0.8px,transparent_1px)] bg-size-[10px_10px] bg-center opacity-20" />
      <span className="absolute top-3 left-3 bg-background px-1 text-xs tabular-nums">{project.index}</span>
      <svg viewBox="0 0 64 36" fill="currentColor" className="relative h-27 max-w-full motion-safe:transition-transform motion-safe:group-hover:scale-110">
        <g transform="translate(16 2)">{illustrations[project.id]}</g>
        <path d="M10 6h1v2h2v1h-2v2h-1V9H8V8h2zm41 17h1v3h3v1h-3v3h-1v-3h-3v-1h3zM14 28h1v1h-1zM47 5h1v1h-1z" />
      </svg>
    </div>
  );
}
