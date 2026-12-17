import { Button } from "@luccasfr/ui/components/button";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@luccasfr/ui/components/command";
import { Kbd } from "@luccasfr/ui/components/kbd";
import {
  ExternalLink,
  AtSign,
  FolderGit2,
  Hash,
  Languages,
  Monitor,
  Moon,
  Search,
  Sun,
} from "lucide-react";
import { useState } from "react";

import { useTheme } from "@/components/theme-provider";
import { useMountEffect } from "@/hooks/use-mount-effect";
import { useI18n } from "@/i18n/locale";
import { profile, projects, sections } from "@/lib/content";
import { copyEmail } from "@/lib/copy-email";

export function CommandMenu() {
  const [open, setOpen] = useState(false);
  const { setTheme } = useTheme();
  const { t, locale, setLocale } = useI18n();

  useMountEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const run = (action: () => void) => {
    setOpen(false);
    action();
  };

  const goTo = (id: string) => document.getElementById(id)?.scrollIntoView();
  const openUrl = (url: string) => window.open(url, "_blank", "noopener,noreferrer");

  return (
    <>
      <Button
        variant="outline"
        onClick={() => setOpen(true)}
        aria-label={t.header.searchLabel}
        className="size-9 gap-3 border-transparent p-0 sm:w-auto sm:border-foreground/25 sm:px-2.5"
      >
        <Search />
        <Kbd className="hidden bg-transparent p-0 text-current sm:inline-flex">{t.shortcut}</Kbd>
      </Button>

      <CommandDialog
        open={open}
        onOpenChange={setOpen}
        title={t.palette.title}
        description={t.palette.description}
      >
        <Command
          label={t.palette.title}
          className="bg-background **:data-selected:bg-foreground **:data-selected:text-background **:data-selected:*:text-background!"
        >
          <CommandInput aria-label={t.header.searchLabel} placeholder={t.palette.placeholder} />
          <CommandList label={t.palette.title} className="max-h-[min(50svh,24rem)]">
            <CommandEmpty>{t.palette.empty}</CommandEmpty>
            <CommandGroup heading={t.palette.goTo}>
              {sections.map((section) => (
                <CommandItem key={section} onSelect={() => run(() => goTo(section))}>
                  <Hash />
                  {t.palette.sections[section]}
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading={t.palette.projects}>
              {projects.map((project) => (
                <CommandItem
                  key={project.id}
                  value={`${project.name} ${t.work.projects[project.id].what}`}
                  onSelect={() => run(() => goTo(project.id))}
                >
                  <FolderGit2 />
                  {project.name}
                  <CommandShortcut>{project.index}</CommandShortcut>
                </CommandItem>
              ))}
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading={t.palette.links}>
              <CommandItem onSelect={() => run(() => openUrl(profile.github))}>
                <ExternalLink />
                {t.github}
              </CommandItem>
              <CommandItem onSelect={() => run(() => void copyEmail(t.contact))}>
                <AtSign />
                {t.palette.copyEmail}
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading={t.palette.theme}>
              <CommandItem onSelect={() => run(() => setTheme("dark"))}>
                <Moon />
                {t.theme.dark}
              </CommandItem>
              <CommandItem onSelect={() => run(() => setTheme("light"))}>
                <Sun />
                {t.theme.light}
              </CommandItem>
              <CommandItem onSelect={() => run(() => setTheme("system"))}>
                <Monitor />
                {t.theme.system}
              </CommandItem>
            </CommandGroup>
            <CommandSeparator />
            <CommandGroup heading={t.palette.language}>
              <CommandItem onSelect={() => run(() => setLocale("pt-BR"))} data-checked={locale === "pt-BR"}>
                <Languages />
                {t.portuguese}
              </CommandItem>
              <CommandItem onSelect={() => run(() => setLocale("en-US"))} data-checked={locale === "en-US"}>
                <Languages />
                {t.english}
              </CommandItem>
            </CommandGroup>
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
