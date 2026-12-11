import BlurFade from "@/components/magicui/blur-fade";
import { CvssGauge, getSeverity } from "@/components/section/security-section";
import { DATA, type SecurityCve } from "@/data/resume";
import { cn, cveSlug, formatDate, withBasePath } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

export type LatestPost = {
  title: string;
  summary: string;
  publishedAt: string;
  href: string;
};

const publishedDate = (cve: SecurityCve) =>
  cve.timeline?.find((step) => step.label.toLowerCase() === "published")?.date;

// Newest by "Published" timeline date; CVEs without one fall back to list order.
function getLatestCve(): SecurityCve | undefined {
  const { cves } = DATA.security;
  const dated = cves.filter((cve) => !Number.isNaN(Date.parse(publishedDate(cve) ?? "")));
  if (dated.length === 0) return cves[0];
  return dated.reduce((latest, cve) =>
    Date.parse(publishedDate(cve)!) > Date.parse(publishedDate(latest)!) ? cve : latest
  );
}

function ReadMore({ label }: { label: string }) {
  return (
    <span className="mt-auto inline-flex items-center gap-1 pt-4 font-mono text-xs text-muted-foreground transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
      {label}
      <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
    </span>
  );
}

function LatestCveCard({ cve }: { cve: SecurityCve }) {
  const severity = getSeverity(cve.cvss);
  const published = publishedDate(cve);

  return (
    <a
      href={withBasePath(`security/${cveSlug(cve.id)}`)}
      className="group flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
    >
      <div className={cn("relative flex items-center gap-2 overflow-hidden border-b px-4 py-2", severity.text)}>
        <div
          aria-hidden
          className="absolute inset-0 bg-[repeating-linear-gradient(135deg,currentColor_0_6px,transparent_6px_14px)] opacity-[0.08]"
        />
        <span className="relative flex size-2 shrink-0">
          <span className={cn("absolute inline-flex size-full rounded-full opacity-70 motion-safe:animate-ping", severity.bg)} />
          <span className={cn("relative inline-flex size-2 rounded-full", severity.bg)} />
        </span>
        <span className="relative font-mono text-[10px] font-semibold uppercase tracking-widest">Latest disclosure</span>
        {published && (
          <span className="relative ml-auto font-mono text-[10px] text-muted-foreground">{published}</span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-4">
          <CvssGauge score={cve.cvss} />
          <div className="flex min-w-0 flex-col gap-1.5">
            <span className="font-mono text-sm font-semibold tracking-tight">{cve.id}</span>
            <span
              className={cn(
                "w-fit rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest",
                severity.soft,
                severity.text
              )}
            >
              {severity.label}
            </span>
          </div>
        </div>
        <h3 className="mt-3 font-semibold leading-snug">{cve.title}</h3>
        <ReadMore label="Read the write-up" />
      </div>
    </a>
  );
}

function LatestPostCard({ post }: { post: LatestPost }) {
  return (
    <a
      href={post.href}
      className="group relative flex h-full flex-col overflow-hidden rounded-xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md"
    >
      {/* Notebook page: ruled lines, red margin, folded corner */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(to_bottom,transparent_0,transparent_27px,var(--border)_27px,var(--border)_28px)] [mask-image:linear-gradient(to_bottom,black,transparent)]"
      />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-8 w-px bg-red-400/40" />
      <div
        aria-hidden
        className="absolute right-0 top-0 size-7 rounded-bl-md border-b border-l bg-linear-to-bl from-background from-50% to-muted to-50% transition-all duration-300 group-hover:size-9"
      />
      <div className="relative flex flex-1 flex-col py-4 pl-12 pr-10">
        <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          Latest post · {formatDate(post.publishedAt)}
        </span>
        <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight">{post.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{post.summary}</p>
        <ReadMore label="Read the post" />
      </div>
    </a>
  );
}

export default function LatestSection({ latestPost }: { latestPost?: LatestPost | null }) {
  const latestCve = getLatestCve();
  const cards = [
    latestCve && <LatestCveCard key="cve" cve={latestCve} />,
    latestPost && <LatestPostCard key="post" post={latestPost} />,
  ].filter(Boolean);

  if (cards.length === 0) return null;

  return (
    <section id="latest">
      <div className="flex min-h-0 flex-col gap-y-4">
        <BlurFade delay={BLUR_FADE_DELAY * 5}>
          <h2 className="text-xl font-bold">{DATA.sections.latest.heading}</h2>
        </BlurFade>
        <div className={cn("grid grid-cols-1 gap-3", cards.length > 1 && "sm:grid-cols-2")}>
          {cards.map((card, i) => (
            <BlurFade key={i} delay={BLUR_FADE_DELAY * 6 + i * 0.05} className="h-full">
              {card}
            </BlurFade>
          ))}
        </div>
      </div>
    </section>
  );
}
