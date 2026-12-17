import { Button } from "@luccasfr/ui/components/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@luccasfr/ui/components/dropdown-menu";
import { Moon, Sun } from "lucide-react";

import { useTheme } from "@/components/theme-provider";
import { useI18n } from "@/i18n/locale";

export function ModeToggle() {
  const { setTheme } = useTheme();
  const { t } = useI18n();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger render={<Button variant="ghost" size="icon-lg" className="relative hover:bg-foreground hover:text-background aria-expanded:bg-foreground aria-expanded:text-background" />}>
        <Sun className="hidden size-5 dark:block" />
        <Moon className="size-5 dark:hidden" />
        <span className="sr-only">{t.theme.toggle}</span>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="bg-background **:data-highlighted:bg-foreground **:data-highlighted:text-background">
        <DropdownMenuItem onClick={() => setTheme("light")}>{t.theme.light}</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("dark")}>{t.theme.dark}</DropdownMenuItem>
        <DropdownMenuItem onClick={() => setTheme("system")}>{t.theme.system}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
