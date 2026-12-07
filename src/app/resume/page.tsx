import type { Metadata } from "next";
import { Download } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { ResumeDocument } from "@/components/resume-document";
import { profile, resumePdfPath } from "@/lib/profile";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume for ${profile.name}, ${profile.role}.`,
};

export default function ResumePage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-12 md:px-8 md:py-16">
      <div className="flex flex-col gap-6 border-b border-foreground pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-mono text-[0.7rem] tracking-[0.2em] text-muted-foreground uppercase">
            Document
          </p>
          <h1 className="mt-3 font-display text-5xl tracking-tight md:text-7xl">
            Resume
          </h1>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={resumePdfPath}
            download="Ujjwal-Adhikari-Resume-2026.pdf"
            className={cn(buttonVariants({ size: "lg" }), "h-11 px-4 md:h-10")}
          >
            <Download />
            Download PDF
          </a>
        </div>
      </div>

      <div className="mt-10 border border-border">
        <ResumeDocument />
      </div>
    </div>
  );
}
