import { Button } from "@luccasfr/ui/components/button";
import { Earth, Plus, RefreshCw } from "lucide-react";
import { useCallback, useState } from "react";

import { useTheme } from "@/components/theme-provider";
import { useSaoPauloClock } from "@/hooks/use-clock";
import { useI18n } from "@/i18n/locale";
import { portrait } from "@/lib/portrait";

import { AsciiPortrait } from "./ascii-portrait";

// A grade acompanha o tamanho exibido. Passos inteiros evitam o efeito moiré
// quando o navegador reduz o retrato para uma coluna estreita.
function drawDots(canvas: HTMLCanvasElement, light: boolean, width: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx || !width) return;

  const { dots, dotSize } = portrait;
  const pitch = Math.max(2, Math.floor(width / dotSize) + 1);
  const count = Math.floor(width / pitch);
  const scale = dotSize / count;
  const tones = Uint8Array.from(dots, (char) => {
    const v = char.charCodeAt(0);
    return light && v ? 255 - v : v;
  });
  const ratio = Math.max(2, Math.round(window.devicePixelRatio));
  canvas.width = canvas.height = Math.round(width * ratio);
  const step = pitch * ratio;
  const offset = (Math.floor((width % pitch) / 2) + 1.5) * ratio;
  ctx.beginPath();
  for (let y = 0; y < count; y++) {
    for (let x = 0; x < count; x++) {
      const row = (y + 0.5) * scale - 0.5;
      const col = (x + 0.5) * scale - 0.5;
      const i = Math.floor(row) * dotSize + Math.floor(col);
      const dx = col % 1;
      const dy = row % 1;
      const top = tones[i]! * (1 - dx) + tones[i + 1]! * dx;
      const bottom = tones[i + dotSize]! * (1 - dx) + tones[i + dotSize + 1]! * dx;
      const value = top * (1 - dy) + bottom * dy;
      if (!value) continue;
      const tone = value / 255;
      const radius = step * 0.56 * tone ** 0.71;
      const cx = x * step + offset;
      const cy = y * step + offset;
      ctx.moveTo(cx + radius, cy);
      ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
    }
  }
  ctx.fill();
}

function Clock() {
  const { t } = useI18n();
  const time = useSaoPauloClock();
  return (
    <span className="flex items-center gap-2">
      <Earth className="size-4" aria-hidden />
      {t.city}
      <span aria-hidden className="text-foreground/40">/</span>
      <time className="tabular-nums">{time}</time>
    </span>
  );
}

export function Portrait() {
  const { t } = useI18n();
  const { resolvedTheme } = useTheme();
  const light = resolvedTheme === "light";
  const renderDots = useCallback((canvas: HTMLCanvasElement | null) => {
    if (!canvas) return;
    const observer = new ResizeObserver(() => drawDots(canvas, light, canvas.clientWidth));
    observer.observe(canvas);
    return () => observer.disconnect();
  }, [light]);
  const [ascii, setAscii] = useState(false);
  return (
    <figure className="mx-auto w-full max-w-96 md:mr-0 md:max-w-[29rem]">
      <div className="@container relative aspect-square">
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(currentColor_0.8px,transparent_1px)] bg-size-[14px_14px] bg-center opacity-20" />
        {ascii ? (
          <AsciiPortrait label={t.hero.portraitAlt} className="relative mask-b-from-80% mask-b-to-100% contrast-150" />
        ) : (
          <canvas
            ref={renderDots}
            role="img"
            aria-label={t.hero.dotsAlt}
            width={portrait.dotSize}
            height={portrait.dotSize}
            className="relative aspect-square w-full mask-b-from-80% mask-b-to-100% motion-safe:animate-rise dark:invert"
          />
        )}
        {["-top-2 -left-2", "-top-2 -right-2", "-bottom-2 -left-2", "-right-2 -bottom-2"].map((position) => (
          <Plus key={position} aria-hidden strokeWidth={1.5} className={`absolute size-4 ${position}`} />
        ))}
      </div>
      <figcaption className="mt-4 flex items-center justify-between gap-1 text-xs text-foreground/75">
        <Clock />
        <Button
          variant="ghost"
          aria-label={t.hero.switchPortrait}
          aria-pressed={ascii}
          className="-mr-2 gap-2 px-2 text-inherit uppercase hover:text-background"
          onClick={() => setAscii(!ascii)}
        >
          <RefreshCw className="size-3.5 motion-safe:transition-transform motion-safe:group-hover/button:rotate-90" />
          {ascii ? t.hero.dots : t.ascii}
        </Button>
      </figcaption>
    </figure>
  );
}
