import {
  education,
  experience,
  profile,
  projects,
  skills,
} from "@/lib/profile";

export function ResumeDocument() {
  return (
    <article className="bg-card text-card-foreground">
      <header className="border-b border-foreground px-6 py-8 md:px-10">
        <h2 className="font-display text-4xl leading-none tracking-tight sm:text-5xl md:text-6xl">
          {profile.name}
        </h2>
        <p className="mt-3 font-mono text-[0.7rem] tracking-[0.16em] uppercase">
          {profile.role}
        </p>
        <ul className="mt-5 flex flex-col gap-1 text-sm md:flex-row md:flex-wrap md:gap-x-5">
          <li>
            <a href={`mailto:${profile.email}`}>{profile.email}</a>
          </li>
          <li>
            <a href={profile.phoneHref}>{profile.phone}</a>
          </li>
          <li>
            <a href={profile.linkedin}>linkedin.com/in/ujjwal-adhikari</a>
          </li>
          <li>
            <a href={profile.github}>github.com/ZayeUS</a>
          </li>
        </ul>
      </header>

      <div className="space-y-10 px-6 py-8 md:px-10">
        <section>
          <h3 className="font-mono text-[0.7rem] tracking-[0.2em] uppercase">
            Experience
          </h3>
          <ul className="mt-4 space-y-6">
            {experience.map((role) => (
              <li key={role.org}>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <p className="font-medium">
                    {role.title}, {role.org}
                  </p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {role.dates} · {role.location}
                  </p>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm leading-relaxed text-foreground/80">
                  {role.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="font-mono text-[0.7rem] tracking-[0.2em] uppercase">
            Projects
          </h3>
          <ul className="mt-4 space-y-6">
            {projects.map((project) => (
              <li key={project.name}>
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <p className="font-medium">{project.name}</p>
                  <p className="font-mono text-xs text-muted-foreground">
                    {project.date} · {project.stack.join(", ")}
                  </p>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-sm leading-relaxed text-foreground/80">
                  {project.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h3 className="font-mono text-[0.7rem] tracking-[0.2em] uppercase">
            Technical skills
          </h3>
          <dl className="mt-4 space-y-2 text-sm">
            {skills.map((group) => (
              <div key={group.label} className="grid gap-1 sm:grid-cols-[8rem_1fr]">
                <dt className="text-muted-foreground">{group.label}</dt>
                <dd>{group.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section>
          <h3 className="font-mono text-[0.7rem] tracking-[0.2em] uppercase">
            Education
          </h3>
          <div className="mt-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
            <p className="font-medium">
              {education.school} — {education.program}
            </p>
            <p className="font-mono text-xs text-muted-foreground">
              {education.date}
            </p>
          </div>
          <p className="mt-2 text-sm text-foreground/80">
            Relevant courses: {education.courses.join(", ")}
          </p>
        </section>
      </div>
    </article>
  );
}
