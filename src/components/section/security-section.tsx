/* eslint-disable @next/next/no-img-element */
import React from "react";
import BlurFade from "@/components/magicui/blur-fade";
import { DATA, type SecurityCertification, type SecurityCve } from "@/data/resume";
import { cn, cveSlug, withBasePath } from "@/lib/utils";
import { ArrowRight, ArrowUpRight, BadgeCheck, Bug, Fingerprint, ShieldCheck } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

type Severity = {
  label: string;
  text: string;
  bg: string;
  soft: string;
};

// CVSS v3 qualitative severity rating scale
export function getSeverity(score: number): Severity {
  if (score >= 9)
    return { label: "Critical", text: "text-red-600 dark:text-red-400", bg: "bg-red-500", soft: "border-red-500/30 bg-red-500/10" };
  if (score >= 7)
    return { label: "High", text: "text-orange-600 dark:text-orange-400", bg: "bg-orange-500", soft: "border-orange-500/30 bg-orange-500/10" };
  if (score >= 4)
    return { label: "Medium", text: "text-amber-600 dark:text-amber-400", bg: "bg-amber-500", soft: "border-amber-500/30 bg-amber-500/10" };
  if (score > 0)
    return { label: "Low", text: "text-sky-600 dark:text-sky-400", bg: "bg-sky-500", soft: "border-sky-500/30 bg-sky-500/10" };
  return { label: "None", text: "text-muted-foreground", bg: "bg-muted-foreground", soft: "border-border bg-muted" };
}

export function CvssGauge({ score }: { score: number }) {
  const severity = getSeverity(score);
  const radius = 26;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(Math.max(score / 10, 0), 1);

  return (
    <div className={cn("relative size-16 shrink-0", severity.text)} aria-label={`CVSS ${score.toFixed(1)} (${severity.label})`}>
      <svg viewBox="0 0 64 64" className="size-full -rotate-90">
        <circle cx="32" cy="32" r={radius} fill="none" stroke="currentColor" strokeOpacity={0.15} strokeWidth={5} />
        <circle
          cx="32"
          cy="32"
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={5}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={circumference * (1 - progress)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="font-mono text-base font-bold">{score.toFixed(1)}</span>
        <span className="mt-0.5 text-[8px] uppercase tracking-widest text-muted-foreground">CVSS</span>
      </div>
    </div>
  );
}

function SubHeading({ icon: Icon, label, count }: { icon: React.ElementType; label: string; count: number }) {
  return (
    <div className="flex items-center gap-3">
      <Icon className="size-4 text-emerald-600 dark:text-emerald-400" aria-hidden />
      <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em]">{label}</h3>
      <span className="font-mono text-xs text-muted-foreground">[{String(count).padStart(2, "0")}]</span>
      <div className="h-px flex-1 border-t border-dashed border-border" />
    </div>
  );
}

type CveCardProps = {
  cve: SecurityCve;
  /** Makes the whole card link to the CVE's write-up page. */
  writeupHref?: string;
  /** "page" renders the title as the page heading, for the write-up page itself. */
  variant?: "card" | "page";
};

export function CveCard({ cve, writeupHref, variant = "card" }: CveCardProps) {
  const severity = getSeverity(cve.cvss);
  const meta = [
    { label: "Product", value: [cve.vendor, cve.product].filter(Boolean).join(" ") },
    { label: "Affected", value: cve.affected },
    { label: "Weakness", value: [cve.cwe, cve.cweName].filter(Boolean).join(" · ") },
  ].filter((item) => item.value);

  return (
    <article
      className={cn(
        "group relative overflow-hidden rounded-xl border bg-card/70 p-4 pl-5 shadow-sm",
        variant === "card" && "transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md",
        writeupHref && "hover:border-emerald-500/40"
      )}
    >
      <div aria-hidden className={cn("absolute inset-y-0 left-0 w-1", severity.bg)} />
      <div className="grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-2 sm:items-start">
        <div className="sm:row-span-3">
          <CvssGauge score={cve.cvss} />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-sm font-semibold tracking-tight">{cve.id}</span>
          <span className={cn("rounded-full border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-widest", severity.soft, severity.text)}>
            {severity.label}
          </span>
          {cve.href && (
            <a
              href={cve.href}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 ml-auto inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Advisory
              <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </a>
          )}
        </div>
        {variant === "page" ? (
          <h1 className="col-span-2 text-2xl font-semibold leading-tight tracking-tight sm:col-span-1 sm:col-start-2 sm:text-3xl">
            {cve.title}
          </h1>
        ) : (
          <h4 className="col-span-2 font-semibold leading-snug sm:col-span-1 sm:col-start-2">
            {writeupHref ? (
              // Stretched link: its ::after covers the card so the whole card is clickable.
              <a href={writeupHref} className="after:absolute after:inset-0">
                {cve.title}
              </a>
            ) : (
              cve.title
            )}
          </h4>
        )}
        {meta.length > 0 && (
          <dl className="col-span-2 grid grid-cols-1 gap-x-4 gap-y-1 text-xs sm:col-span-1 sm:col-start-2 sm:grid-cols-3">
            {meta.map((item) => (
              <div key={item.label} className="min-w-0">
                <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">{item.label}</dt>
                <dd className="wrap-break-word font-mono">{item.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      {variant === "page" && cve.vector && (
        <code className="relative z-10 mt-3 block overflow-x-auto whitespace-nowrap rounded-md border bg-muted/50 px-2 py-1 font-mono text-[11px] text-muted-foreground">
          {cve.vector}
        </code>
      )}

      {variant === "page" && cve.timeline && cve.timeline.length > 0 && (
        <ol
          className="mt-4 grid gap-2"
          style={{ gridTemplateColumns: `repeat(${cve.timeline.length}, minmax(0, 1fr))` }}
          aria-label="Disclosure timeline"
        >
          {cve.timeline.map((step, index) => (
            <li key={step.label} className="flex min-w-0 flex-col gap-1">
              <div className="flex items-center gap-1">
                <span className="size-2.5 shrink-0 rounded-full bg-emerald-500 ring-4 ring-emerald-500/15" />
                {index < cve.timeline!.length - 1 && (
                  <span className="h-px flex-1 bg-linear-to-r from-emerald-500/60 to-border" />
                )}
              </div>
              <span className="text-[10px] uppercase tracking-wider text-muted-foreground">{step.label}</span>
              <span className="wrap-break-word font-mono text-[11px] sm:text-xs">{step.date}</span>
            </li>
          ))}
        </ol>
      )}

      {writeupHref && variant === "card" && (
        <div
          aria-hidden
          className="mt-4 flex justify-end border-t border-dashed pt-3 font-mono text-xs text-muted-foreground transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400"
        >
          <span className="inline-flex items-center gap-1">
            Read the write-up
            <ArrowRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      )}
    </article>
  );
}

function CertificationCard({ cert }: { cert: SecurityCertification }) {
  return (
    <div className="group relative h-full overflow-hidden rounded-xl p-px shadow-sm transition-shadow hover:shadow-md">
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(110deg,var(--color-emerald-500),var(--color-sky-500),var(--color-violet-500),var(--color-emerald-500))] bg-size-[200%_100%] opacity-50 transition-opacity duration-300 group-hover:opacity-100 motion-safe:animate-holo"
      />
      <div className="relative flex h-full gap-4 rounded-[calc(var(--radius-xl)-1px)] bg-card p-4">
        <div className="relative flex size-16 shrink-0 items-center justify-center rounded-lg border bg-muted/50">
          <span className="font-mono text-sm font-bold tracking-tight">{cert.short}</span>
          {cert.issuerLogoUrl && (
            <img
              src={cert.issuerLogoUrl}
              alt={cert.issuer}
              className="absolute -bottom-2 -right-2 size-6 rounded-full border bg-white object-contain p-0.5 shadow"
            />
          )}
          <BadgeCheck className="absolute -top-2 -left-2 size-5 rounded-full bg-card text-emerald-500" aria-label="Verified" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <h4 className="font-semibold leading-snug">{cert.name}</h4>
          <p className="text-sm text-muted-foreground">{cert.issuer}</p>
          <p className="font-mono text-[11px] text-muted-foreground">
            {cert.issued} · {cert.expires ? `exp. ${cert.expires}` : "no expiry"}
          </p>
          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
            {cert.credentialId && (
              <span className="inline-flex min-w-0 items-center gap-1 font-mono text-[11px] text-muted-foreground">
                <Fingerprint className="size-3.5 shrink-0" aria-hidden />
                <span className="truncate">{cert.credentialId}</span>
              </span>
            )}
            {cert.href && (
              <a
                href={cert.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 transition-colors hover:text-emerald-500 dark:text-emerald-400"
              >
                Verify
                <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Shown until the first CVE or certification is added.
function EmptyTerminal() {
  const lines: { prompt?: boolean; text: string; tone?: "muted" | "error" | "ok" }[] = [
    { prompt: true, text: "ls ~/security/cves" },
    { text: "ls: cannot open directory 'cves': under responsible disclosure", tone: "error" },
    { prompt: true, text: "cat ~/security/certifications.txt" },
    { text: "cat: certifications.txt: still studying, ask again later", tone: "error" },
    { prompt: true, text: "sudo cat /etc/0days" },
    { text: "[sudo] password for visitor: ********", tone: "muted" },
    { text: "visitor is not in the sudoers file. This incident will be reported.", tone: "error" },
    { prompt: true, text: "echo $STATUS" },
    { text: "Patching the vendors first. Bragging rights come after the fix. 🔒", tone: "ok" },
  ];

  return (
    <div className="overflow-hidden rounded-xl border bg-card shadow-sm">
      <div className="flex items-center gap-2 border-b bg-muted/40 px-4 py-2">
        <span className="size-2.5 rounded-full bg-red-500/80" />
        <span className="size-2.5 rounded-full bg-amber-500/80" />
        <span className="size-2.5 rounded-full bg-emerald-500/80" />
        <span className="ml-2 truncate font-mono text-xs text-muted-foreground">visitor@oguz: ~/security</span>
      </div>
      <div className="space-y-1.5 p-4 font-mono text-xs sm:text-sm">
        {lines.map((line, index) => (
          <BlurFade key={index} delay={BLUR_FADE_DELAY * 6 + index * 0.12}>
            <div
              className={cn(
                "wrap-break-word",
                line.prompt && "pt-1.5 text-foreground",
                line.tone === "muted" && "text-muted-foreground",
                line.tone === "error" && "text-red-600 dark:text-red-400",
                line.tone === "ok" && "text-emerald-700 dark:text-emerald-300"
              )}
            >
              {line.prompt && <span className="text-emerald-600 dark:text-emerald-400">❯ </span>}
              {line.text}
            </div>
          </BlurFade>
        ))}
        <BlurFade delay={BLUR_FADE_DELAY * 6 + lines.length * 0.12}>
          <div className="pt-1.5">
            <span className="text-emerald-600 dark:text-emerald-400">❯</span>{" "}
            <span className="inline-block h-4 w-2 translate-y-0.5 bg-foreground/70 motion-safe:animate-caret" />
          </div>
        </BlurFade>
      </div>
    </div>
  );
}

export default function SecuritySection() {
  const { cves, certifications } = DATA.security;

  return (
    <div className="flex min-h-0 flex-col gap-y-8">
      <div className="flex flex-col items-center justify-center gap-y-4">
        <div className="flex w-full items-center">
          <div className="h-px flex-1 bg-linear-to-r from-transparent from-5% via-emerald-500/40 via-95% to-transparent" />
          <div className="z-10 flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-1">
            <ShieldCheck className="size-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden />
            <span className="font-mono text-sm font-medium text-emerald-700 dark:text-emerald-300">{DATA.sections.security.label}</span>
          </div>
          <div className="h-px flex-1 bg-linear-to-l from-transparent from-5% via-emerald-500/40 via-95% to-transparent" />
        </div>
        <div className="flex flex-col items-center justify-center gap-y-3">
          <h2 className="text-center text-3xl font-bold tracking-tighter sm:text-4xl">{DATA.sections.security.heading}</h2>
          <p className="text-balance text-center text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed">
            {DATA.sections.security.text}
          </p>
        </div>
      </div>

      {cves.length === 0 && certifications.length === 0 && <EmptyTerminal />}

      {cves.length > 0 && (
        <div className="flex flex-col gap-4">
          <SubHeading icon={Bug} label="Disclosed CVEs" count={cves.length} />
          {cves.map((cve, index) => (
            <BlurFade key={cve.id} delay={BLUR_FADE_DELAY * 7 + index * 0.05}>
              <CveCard cve={cve} writeupHref={withBasePath(`security/${cveSlug(cve.id)}`)} />
            </BlurFade>
          ))}
        </div>
      )}

      {certifications.length > 0 && (
        <div className="flex flex-col gap-4">
          <SubHeading icon={BadgeCheck} label="Certifications" count={certifications.length} />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {certifications.map((cert, index) => (
              <BlurFade key={cert.name + cert.credentialId} delay={BLUR_FADE_DELAY * 8 + index * 0.05} className="h-full">
                <CertificationCard cert={cert} />
              </BlurFade>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
