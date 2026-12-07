import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/lib/profile";
import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="mx-auto w-full max-w-6xl px-5 pt-12 pb-16 md:px-8 md:pt-24 md:pb-28">
      <Reveal trigger="load" amount={1} className="min-w-0">
        <p className="font-mono text-[0.7rem] tracking-[0.2em] text-muted-foreground uppercase">
          Portfolio · 2026
        </p>

        <div className="mt-6 grid items-start gap-8 md:mt-8 lg:grid-cols-[minmax(0,1fr)_minmax(16rem,22rem)] lg:gap-x-12 xl:gap-x-16">
          <div className="contents lg:flex lg:min-w-0 lg:flex-col lg:gap-8">
            <h1 className="order-1 font-display text-[clamp(2.75rem,8vw,6.75rem)] leading-[0.88] tracking-tight break-words lg:order-none">
              Ujjwal
              <br />
              Adhikari
              <span className="text-muted-foreground">.</span>
            </h1>

            <div className="order-3 flex min-w-0 max-w-md flex-col gap-5 lg:order-none">
              <p className="font-mono text-[0.7rem] tracking-[0.18em] uppercase lg:hidden">
                {profile.role}
              </p>
              <p className="text-base leading-relaxed text-foreground/80 md:text-lg">
                {profile.summary}
              </p>
              <p className="font-mono text-[0.68rem] leading-relaxed tracking-[0.08em] text-muted-foreground uppercase sm:text-xs sm:tracking-[0.12em] lg:hidden">
                {profile.locations}
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/resume"
                  className={cn(buttonVariants({ size: "lg" }), "h-11 px-4 md:h-10")}
                >
                  View resume
                </Link>
                <a
                  href={`mailto:${profile.email}`}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-11 px-4 md:h-10",
                  )}
                >
                  Email
                </a>
              </div>
            </div>
          </div>

          <figure className="order-2 w-full max-w-56 sm:max-w-64 lg:order-none lg:max-w-none lg:self-start lg:justify-self-end">
            <div className="lg:border lg:border-foreground lg:p-2.5">
              <div className="relative aspect-[3/4] overflow-hidden">
                <Image
                  src="/profilepic.jpeg"
                  alt="Ujjwal Adhikari"
                  fill
                  priority
                  sizes="(min-width: 1024px) 22rem, 16rem"
                  className="object-cover object-[center_30%]"
                />
              </div>
            </div>
            <figcaption className="mt-4 hidden max-w-xs lg:block">
              <p className="font-mono text-[0.7rem] tracking-[0.18em] uppercase">
                {profile.role}
              </p>
              <p className="mt-2 font-mono text-[0.68rem] leading-relaxed tracking-[0.08em] text-muted-foreground uppercase">
                {profile.locations}
              </p>
            </figcaption>
          </figure>
        </div>
      </Reveal>
    </section>
  );
}
