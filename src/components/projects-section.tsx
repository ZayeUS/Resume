import { Reveal } from "@/components/motion/reveal";
import { SectionLabel } from "@/components/section-label";
import { projects } from "@/lib/profile";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8 md:py-24"
    >
      <Reveal amount={0.2} stagger>
        <SectionLabel index="02" title="Projects" meta="02 shipped" />
        <ol className="divide-y divide-border border-b border-border">
        {projects.map((project) => (
          <li
            key={project.name}
            className="index-row grid gap-5 py-7 md:grid-cols-[minmax(0,16rem)_1fr] md:gap-12 md:py-10"
          >
            <div className="min-w-0">
              <h3 className="index-shift font-display text-4xl leading-none tracking-tight sm:text-5xl md:text-6xl">
                {project.name}
              </h3>
              <p className="mt-3 font-mono text-xs tracking-[0.14em] text-muted-foreground uppercase">
                {project.date}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="border border-border px-2 py-1 font-mono text-[0.65rem] tracking-[0.12em] uppercase"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <ul className="max-w-xl space-y-3 self-end text-sm leading-relaxed text-foreground/75 md:pb-1">
              {project.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </li>
        ))}
        </ol>
      </Reveal>
    </section>
  );
}
