import BlurFade from "@/components/magicui/blur-fade";
import ProjectsSection from "@/components/section/projects-section";

export default function ProjectsPage() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <BlurFade delay={0.04}>
        <ProjectsSection />
      </BlurFade>
    </main>
  );
}
