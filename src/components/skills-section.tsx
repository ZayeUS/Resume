import { Reveal } from "@/components/motion/reveal";
import { SectionLabel } from "@/components/section-label";
import { education, skills } from "@/lib/profile";

export function SkillsSection() {
  return (
    <section
      id="skills"
      className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8 md:pt-24 md:pb-8"
    >
      <Reveal amount={0.25} stagger>
      <SectionLabel index="03" title="Skills" />
      <div
        className="grid gap-8 border-b border-border py-7 md:grid-cols-3 md:gap-10 md:py-10"
      >
        {skills.map((group) => (
          <div key={group.label}>
            <h3 className="font-mono text-[0.7rem] tracking-[0.18em] text-muted-foreground uppercase">
              {group.label}
            </h3>
            <ul className="mt-4 space-y-1.5 text-sm">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      </Reveal>

      <div id="education" className="pt-8 md:pt-10">
        <Reveal amount={0.4} stagger>
        <SectionLabel index="04" title="Education" />
        <div
          className="grid gap-3 pt-5 md:grid-cols-[1fr_auto] md:items-end md:pt-6"
        >
          <div className="min-w-0">
            <h3 className="font-display text-3xl tracking-tight sm:text-4xl md:text-5xl">
              {education.school}
            </h3>
            <p className="mt-3 text-sm">{education.program}</p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/70">
              {education.courses.join(" · ")}
            </p>
          </div>
          <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
            {education.date}
          </p>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
