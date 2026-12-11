import BlurFade from "@/components/magicui/blur-fade";
import SecuritySection from "@/components/section/security-section";

export default function SecurityPage() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <section id="security">
        <BlurFade delay={0.04}>
          <SecuritySection />
        </BlurFade>
      </section>
    </main>
  );
}
