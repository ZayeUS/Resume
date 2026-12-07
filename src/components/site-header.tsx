"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  useEffect,
  useState,
  type ComponentType,
  type MouseEvent,
} from "react";
import {
  useDesktopMotion,
  useReducedMotion,
} from "@/components/motion/use-desktop-motion";
import { nav, profile } from "@/lib/profile";
import { cn } from "@/lib/utils";

const menuList = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.028, delayChildren: 0.03 },
  },
};

const menuItem = {
  hidden: { opacity: 0, y: 10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.18, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const linkClass =
  "font-mono text-[0.7rem] tracking-[0.16em] uppercase transition-colors hover:text-foreground";

export function SiteHeader() {
  const pathname = usePathname();
  const desktopMotion = useDesktopMotion();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [menuMotion, setMenuMotion] = useState(true);
  const [Progress, setProgress] = useState<ComponentType | null>(null);

  useEffect(() => {
    if (!desktopMotion) return;

    let cancelled = false;
    void import("./scroll-progress").then((mod) => {
      if (!cancelled) setProgress(() => mod.ScrollProgress);
    });

    return () => {
      cancelled = true;
    };
  }, [desktopMotion]);

  useEffect(() => {
    if (!open) return;

    const previousBody = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousBody;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const onHome = pathname === "/";

  function hrefFor(id: string) {
    return onHome ? `#${id}` : `/#${id}`;
  }

  function unlockPage() {
    document.body.style.overflow = "";
    document.documentElement.style.overflow = "";
  }

  function close() {
    unlockPage();
    setOpen(false);
  }

  function scrollToSection(event: MouseEvent<HTMLAnchorElement>, id: string) {
    event.preventDefault();
    unlockPage();
    setMenuMotion(false);
    setOpen(false);

    const behavior = reduce ? "auto" : "smooth";
    const target = document.getElementById(id);

    if (!target) {
      window.location.assign(`/#${id}`);
      return;
    }

    window.history.pushState(null, "", `#${id}`);
    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior, block: "start" });
      setMenuMotion(true);
    });
  }

  const panelTransition = reduce
    ? { duration: 0 }
    : { duration: 0.18, ease: [0.22, 1, 0.36, 1] as const };

  return (
    <>
    {open ? (
      <button
        type="button"
        tabIndex={-1}
        aria-hidden
        className="fixed inset-0 z-40 cursor-default md:hidden"
        onClick={close}
      />
    ) : null}
    <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background md:bg-background/80 md:backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <Link
          href="/"
          className="font-display text-xl leading-none tracking-tight"
          onClick={close}
        >
          {profile.name.split(" ")[0]}
          <span className="text-muted-foreground">.</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          {nav.map((item) => (
            <a
              key={item.id}
              href={hrefFor(item.id)}
              className={cn(linkClass, "text-muted-foreground")}
              onClick={(event) => scrollToSection(event, item.id)}
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/resume"
            className={cn(
              linkClass,
              pathname === "/resume" ? "text-foreground" : "text-muted-foreground",
            )}
            aria-current={pathname === "/resume" ? "page" : undefined}
          >
            Resume
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex size-9 items-center justify-center md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {menuMotion ? (
      <AnimatePresence initial={false}>
        {open ? (
          <motion.nav
            key="mobile-nav"
            id="mobile-nav"
            aria-label="Mobile"
            className="absolute inset-x-0 top-full bg-background px-5 pb-2 shadow-[0_16px_30px_-24px_rgba(40,32,20,0.55)] md:hidden"
            initial={reduce ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={panelTransition}
          >
            <motion.ul
              className="flex flex-col"
              initial="hidden"
              animate="show"
              variants={reduce ? undefined : menuList}
            >
              {nav.map((item) => (
                <motion.li key={item.id} variants={reduce ? undefined : menuItem}>
                  <a
                    href={hrefFor(item.id)}
                    className={cn(linkClass, "block py-2.5 text-foreground")}
                    onClick={(event) => scrollToSection(event, item.id)}
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
              <motion.li variants={reduce ? undefined : menuItem}>
                <Link
                  href="/resume"
                  className={cn(linkClass, "block py-2.5 text-foreground")}
                  onClick={close}
                >
                  Resume
                </Link>
              </motion.li>
            </motion.ul>
          </motion.nav>
        ) : null}
      </AnimatePresence>
      ) : null}

      {Progress ? <Progress /> : null}
    </header>
    </>
  );
}
