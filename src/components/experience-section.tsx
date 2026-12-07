import { Reveal } from "@/components/motion/reveal";
import { SectionLabel } from "@/components/section-label";
import { experience } from "@/lib/profile";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8 md:py-24"
    >
      <Reveal amount={0.18} stagger>
        <SectionLabel index="01" title="Experience" meta="03 roles" />
        <ol className="divide-y divide-border">
        {experience.map((role, index) => (
          <li
            key={role.org}
            className="index-row grid gap-3 py-7 md:grid-cols-[2.5rem_minmax(0,1fr)_9rem] md:gap-8 md:py-10"
          >
            <p className="font-mono text-xs tracking-[0.14em] text-muted-foreground">
              {String(index + 1).padStart(2, "0")}
            </p>
            <div className="min-w-0">
              <h3 className="index-shift font-display text-3xl leading-none tracking-tight sm:text-4xl md:text-5xl">
                {role.title}
              </h3>
              <p className="mt-3 text-sm">
                {role.org}
                <span className="text-muted-foreground"> · {role.dates}</span>
              </p>
              <ul className="mt-4 max-w-2xl space-y-2 text-sm leading-relaxed text-foreground/75">
                {role.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <p className="font-mono text-xs tracking-[0.12em] text-muted-foreground uppercase md:text-right">
              {role.location}
            </p>
          </li>
        ))}
        </ol>
      </Reveal>
    </section>
  );
}
