import BlurFade from "@/components/magicui/blur-fade";
import EducationSection from "@/components/section/education-section";
import SkillsSection from "@/components/section/skills-section";
import WorkSection from "@/components/section/work-section";
import { DATA } from "@/data/resume";

const BLUR_FADE_DELAY = 0.04;

export default function ExperiencePage() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <BlurFade delay={BLUR_FADE_DELAY}>
        <div className="flex flex-col gap-y-4 items-center justify-center">
          <div className="flex items-center w-full">
            <div className="flex-1 h-px bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
            <div className="border bg-primary z-10 rounded-xl px-4 py-1">
              <span className="text-background text-sm font-medium">{DATA.sections.experience.label}</span>
            </div>
            <div className="flex-1 h-px bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
          </div>
          <div className="flex flex-col gap-y-3 items-center justify-center">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">{DATA.sections.experience.heading}</h2>
            <p className="text-muted-foreground md:text-lg/relaxed lg:text-base/relaxed xl:text-lg/relaxed text-balance text-center">
              {DATA.sections.experience.text}
            </p>
          </div>
        </div>
      </BlurFade>
      {DATA.sections.work.enabled && (
        <section id="work">
          <div className="flex min-h-0 flex-col gap-y-6">
            <BlurFade delay={BLUR_FADE_DELAY * 5}>
              <h2 className="text-xl font-bold">{DATA.sections.work.heading}</h2>
            </BlurFade>
            <BlurFade delay={BLUR_FADE_DELAY * 6}>
              <WorkSection />
            </BlurFade>
          </div>
        </section>
      )}
      {DATA.sections.education.enabled && <EducationSection />}
      {DATA.sections.skills.enabled && <SkillsSection />}
    </main>
  );
}
