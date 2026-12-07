import { Reveal } from "@/components/motion/reveal";
import { SectionLabel } from "@/components/section-label";
import { profile } from "@/lib/profile";

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "Phone", value: profile.phone, href: profile.phoneHref },
  { label: "LinkedIn", value: "ujjwal-adhikari", href: profile.linkedin },
  { label: "GitHub", value: "ZayeUS", href: profile.github },
] as const;

export function ContactSection() {
  return (
    <section
      id="contact"
      className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8 md:pt-12 md:pb-24"
    >
      <Reveal amount={0.35} stagger>
      <SectionLabel index="05" title="Contact" />
      <ul
        className="grid border-b border-border sm:grid-cols-2 lg:grid-cols-4"
      >
        {links.map((link) => (
          <li key={link.label} className="border-t border-border">
            <a
              href={link.href}
              className="index-row group flex h-full min-h-16 flex-col justify-center gap-2 py-4 sm:px-4 sm:first:pl-0"
              {...(link.href.startsWith("http")
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
            >
              <span className="font-mono text-[0.7rem] tracking-[0.18em] text-muted-foreground uppercase">
                {link.label}
              </span>
              <span className="index-shift text-sm break-all group-hover:underline">
                {link.value}
              </span>
            </a>
          </li>
        ))}
      </ul>
      </Reveal>
    </section>
  );
}
