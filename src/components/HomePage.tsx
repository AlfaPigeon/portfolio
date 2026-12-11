import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DATA } from "@/data/resume";
import AboutSection from "@/components/section/about-section";
import ContactSection from "@/components/section/contact-section";
import ExploreSection from "@/components/section/explore-section";
import LatestSection, { type LatestPost } from "@/components/section/latest-section";

const BLUR_FADE_DELAY = 0.04;

export default function HomePage({ latestPost }: { latestPost?: LatestPost | null }) {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-2 flex flex-col order-2 md:order-1">
              <BlurFade delay={BLUR_FADE_DELAY}>
                <div className="mb-2 inline-flex max-w-full items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/5 px-3 py-1 font-mono text-xs text-emerald-700 dark:text-emerald-400">
                  <span className="relative flex size-2 shrink-0">
                    <span className="absolute inline-flex size-full rounded-full bg-emerald-500 opacity-60 motion-safe:animate-ping" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  <span className="text-muted-foreground">~$</span>
                  <span className="truncate">{DATA.security.status}</span>
                  <span className="-ml-1.5 motion-safe:animate-caret" aria-hidden>▍</span>
                </div>
              </BlurFade>
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                yOffset={8}
                text={`Hi, I'm ${DATA.name.split(" ")[0]}`}
              />
              <BlurFadeText
                className="text-muted-foreground max-w-[600px] md:text-lg lg:text-xl"
                delay={BLUR_FADE_DELAY}
                text={DATA.description}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 2}>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {DATA.security.focus.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border bg-muted/40 px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                    >
                      <span className="text-emerald-600 dark:text-emerald-400">#</span>
                      {tag}
                    </span>
                  ))}
                </div>
              </BlurFade>
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2 self-start md:self-auto">
              <div className="relative m-3 w-fit">
                <div
                  aria-hidden
                  className="absolute -inset-1.5 rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,var(--color-emerald-500)_70deg,transparent_120deg)] motion-safe:animate-spin-slow"
                />
                {["-top-3 -left-3 border-t-2 border-l-2", "-top-3 -right-3 border-t-2 border-r-2", "-bottom-3 -left-3 border-b-2 border-l-2", "-bottom-3 -right-3 border-b-2 border-r-2"].map((corner) => (
                  <span key={corner} aria-hidden className={`absolute size-4 border-emerald-500/70 ${corner}`} />
                ))}
                <Avatar className="relative size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-background">
                  <AvatarImage alt={DATA.name} src={DATA.avatarUrl} />
                  <AvatarFallback>{DATA.initials}</AvatarFallback>
                </Avatar>
              </div>
            </BlurFade>
          </div>
        </div>
      </section>
      {DATA.sections.about.enabled && <AboutSection />}
      {DATA.sections.latest.enabled && <LatestSection latestPost={latestPost} />}
      {DATA.sections.explore.enabled && <ExploreSection />}
      {DATA.sections.contact.enabled && (
        <section id="contact">
          <BlurFade delay={BLUR_FADE_DELAY * 16}>
            <ContactSection />
          </BlurFade>
        </section>
      )}
    </main>
  );
}
