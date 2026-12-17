import { Button } from "@luccasfr/ui/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@luccasfr/ui/components/dropdown-menu";
import { Separator } from "@luccasfr/ui/components/separator";
import { Globe, Menu } from "lucide-react";
import { useState } from "react";

import { useMountEffect } from "@/hooks/use-mount-effect";
import { useI18n } from "@/i18n/locale";
import { profile, sections } from "@/lib/content";

import { CommandMenu } from "./command-menu";
import { ModeToggle } from "./mode-toggle";

function useActiveSection() {
  const [active, setActive] = useState("");
  useMountEffect(() => {
    function update() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.findLast((id) => {
        const title = document.getElementById(id);
        return title && title.getBoundingClientRect().top <= window.innerHeight * 0.35;
      });
      setActive(atEnd ? "contato" : current ?? "");
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  });
  return active;
}

export default function Header() {
  const { t, toggleLocale } = useI18n();
  const active = useActiveSection();
  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-foreground focus:p-3 focus:text-background">
        {t.header.skip}
      </a>
      <div className="mx-auto flex h-16 max-w-page items-center justify-between gap-2 px-5 sm:px-10 lg:h-20 lg:px-16">
        <a href="#top" className="-ml-1 flex items-center gap-2.5 p-1 text-base font-semibold tracking-tight hover:bg-foreground hover:text-background sm:text-lg">
          <svg aria-hidden viewBox="0 0 28 24" fill="currentColor" className="w-7 sm:w-8">
            <path d="M0 0h6v18h8v6H0zM10 0h18v6H16v4h9v5H10zM18 18h6v6h-6z" />
          </svg>
          {profile.handle}
        </a>
        <nav aria-label={t.header.menu} className="hidden items-center gap-5 lg:flex">
          {sections.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              className="px-2 py-1.5 text-[13px] whitespace-nowrap text-foreground/80 transition-colors hover:bg-foreground hover:text-background aria-[current=location]:bg-foreground aria-[current=location]:text-background"
            >
              {t.palette.sections[id]}
            </a>
          ))}
        </nav>
        <div className="-mr-1 flex items-center gap-0.5 sm:gap-2">
          <CommandMenu />
          <Separator orientation="vertical" className="mx-2 hidden h-5 data-vertical:self-center sm:block" />
          <Button variant="ghost" className="h-9 px-2 text-[13px] hover:bg-foreground hover:text-background" onClick={toggleLocale} aria-label={t.header.language}>
            <Globe className="hidden sm:block" />
            {t.header.languageShort}
          </Button>
          <ModeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="ghost" size="icon-lg" className="hover:bg-foreground hover:text-background aria-expanded:bg-foreground aria-expanded:text-background lg:hidden" aria-label={t.header.menu} />}>
              <Menu className="size-5" />
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48 bg-background **:data-highlighted:bg-foreground **:data-highlighted:text-background">
              {sections.map((id) => (
                <DropdownMenuItem
                  key={id}
                  className="p-3 text-sm aria-[current=location]:bg-foreground aria-[current=location]:text-background"
                  render={<a href={`#${id}`} aria-current={active === id ? "location" : undefined} />}
                >
                  {t.palette.sections[id]}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
