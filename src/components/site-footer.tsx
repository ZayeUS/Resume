import { profile } from "@/lib/profile";

export function SiteFooter() {
  return (
    <footer className="border-t border-foreground bg-foreground text-background">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-8">
        <p className="font-display text-2xl tracking-tight">
          {profile.name}
          <span className="text-background/50">.</span>
        </p>
        <p className="font-mono text-[0.7rem] tracking-[0.16em] text-background/70 uppercase">
          {profile.role}
        </p>
      </div>
    </footer>
  );
}
