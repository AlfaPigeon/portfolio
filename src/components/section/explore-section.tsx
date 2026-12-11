import type React from "react";
import { useState } from "react";
import BlurFade from "@/components/magicui/blur-fade";
import { DATA } from "@/data/resume";
import { cn, withBasePath } from "@/lib/utils";
import { BriefcaseBusiness, FolderGit2, ShieldCheck } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

type ExploreFolder = {
  path: string;
  icon: React.ElementType;
  text: string;
};

function Folder({ folder, onPeek }: { folder: ExploreFolder; onPeek: (path: string | null) => void }) {
  const Icon = folder.icon;

  return (
    <a
      href={withBasePath(folder.path)}
      onMouseEnter={() => onPeek(folder.path)}
      onMouseLeave={() => onPeek(null)}
      onFocus={() => onPeek(folder.path)}
      onBlur={() => onPeek(null)}
      className="group flex min-w-0 flex-col items-center gap-3 rounded-xl p-1 outline-none sm:p-2"
    >
      <div className="relative aspect-[7/6] w-full max-w-24 sm:max-w-28">
        {/* Folder back with tab */}
        <div className="absolute left-0 top-0 h-4 w-2/5 rounded-t-md border border-b-0 border-border bg-muted transition-colors duration-300 group-hover:border-emerald-500/50 group-focus-visible:border-emerald-500/50" />
        <div className="absolute inset-x-0 bottom-0 top-3 rounded-lg rounded-tl-none border border-border bg-muted transition-colors duration-300 group-hover:border-emerald-500/50 group-focus-visible:border-emerald-500/50" />
        {/* Sheet that slides up when the folder opens */}
        <div className="absolute inset-x-3 bottom-3 top-5 flex flex-col gap-1.5 rounded-sm border bg-background p-2 transition-transform duration-300 group-hover:-translate-y-3 group-focus-visible:-translate-y-3">
          <span className="h-0.5 w-3/4 rounded bg-muted-foreground/30" />
          <span className="h-0.5 w-1/2 rounded bg-muted-foreground/30" />
          <span className="h-0.5 w-2/3 rounded bg-muted-foreground/30" />
        </div>
        {/* Front flap */}
        <div className="absolute inset-x-0 bottom-0 top-6 flex origin-bottom items-center justify-center rounded-lg border border-border bg-card/90 shadow-sm backdrop-blur-sm transition-all duration-300 group-hover:border-emerald-500/50 group-hover:[transform:perspective(500px)_rotateX(-28deg)] group-focus-visible:border-emerald-500/50 group-focus-visible:[transform:perspective(500px)_rotateX(-28deg)]">
          <Icon
            className="size-6 text-muted-foreground transition-colors duration-300 group-hover:text-emerald-600 group-focus-visible:text-emerald-600 dark:group-hover:text-emerald-400 dark:group-focus-visible:text-emerald-400"
            aria-hidden
          />
        </div>
      </div>
      <span className="font-mono text-xs text-muted-foreground transition-colors group-hover:text-foreground group-focus-visible:text-foreground">
        {folder.path}/
      </span>
    </a>
  );
}

export default function ExploreSection() {
  const [peeked, setPeeked] = useState<string | null>(null);

  const candidates: (ExploreFolder | false)[] = [
    DATA.sections.security.enabled && { path: "security", icon: ShieldCheck, text: DATA.sections.security.text },
    DATA.sections.experience.enabled && { path: "experience", icon: BriefcaseBusiness, text: DATA.sections.experience.text },
    DATA.sections.projects.enabled && { path: "projects", icon: FolderGit2, text: DATA.sections.projects.text },
  ];
  const folders = candidates.filter((folder): folder is ExploreFolder => Boolean(folder));
  const active = folders.find((folder) => folder.path === peeked);

  return (
    <section id="explore">
      <div className="flex min-h-0 flex-col gap-y-4">
        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <h2 className="text-xl font-bold">{DATA.sections.explore.heading}</h2>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 6}>
          <div className="grid grid-cols-3 gap-2 sm:gap-6">
            {folders.map((folder) => (
              <Folder key={folder.path} folder={folder} onPeek={setPeeked} />
            ))}
          </div>
        </BlurFade>
        <BlurFade delay={BLUR_FADE_DELAY * 7}>
          <div className="min-h-24 rounded-xl border bg-card/60 px-4 py-3 font-mono text-xs" aria-live="polite">
            <div className="text-muted-foreground">
              <span className="text-emerald-600 dark:text-emerald-400">❯</span>{" "}
              {active ? `cat ~/${active.path}/README` : "ls ~/"}
            </div>
            <p
              key={active?.path ?? "hint"}
              className={cn(
                "mt-1.5 animate-in fade-in slide-in-from-bottom-1 duration-300 text-pretty font-sans text-sm",
                active ? "text-foreground" : "text-muted-foreground"
              )}
            >
              {active ? (
                active.text
              ) : (
                <>
                  <span className="[@media(hover:none)]:hidden">Hover a folder to peek inside.</span>
                  <span className="hidden [@media(hover:none)]:inline">Tap a folder to open it.</span>
                </>
              )}
            </p>
          </div>
        </BlurFade>
      </div>
    </section>
  );
}
