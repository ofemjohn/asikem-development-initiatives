"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { nav, telHref } from "@/lib/site";

export function Header({ phone, hours }: { phone: string; hours: string }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // close drawer on route change
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      {/* utility bar */}
      <div
        className={clsx(
          "hidden overflow-hidden bg-navy-950 text-white/80 transition-all duration-300 md:block",
          scrolled ? "max-h-0" : "max-h-10",
        )}
      >
        <div className="container-x flex h-9 items-center justify-between text-xs">
          <p>
            Need to talk? Confidential support, {hours}.{" "}
            <Link href="/get-help" className="font-semibold text-gold-300 underline-offset-4 hover:underline">
              How we can help
            </Link>
          </p>
          <a href={telHref(phone)} className="inline-flex items-center gap-1.5 hover:text-white">
            <Phone className="size-3" /> {phone}
          </a>
        </div>
      </div>

      <div
        className={clsx(
          "transition-all duration-300",
          solid ? "border-b border-line bg-paper/90 shadow-soft backdrop-blur-xl" : "bg-transparent",
        )}
      >
        <div className="container-x flex h-20 items-center justify-between gap-6">
          <Logo light={!solid} />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + "/");
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={clsx(
                    "relative rounded-full px-3.5 py-2 text-[0.9rem] font-medium transition-colors",
                    solid ? "text-ink hover:text-navy-800" : "text-white/85 hover:text-white",
                    active && (solid ? "text-navy-800" : "text-white"),
                  )}
                >
                  {item.label}
                  {active ? (
                    <motion.span
                      layoutId="nav-dot"
                      className="absolute -bottom-0.5 left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-gold-500"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/get-help"
              className={clsx(
                "hidden min-h-11 items-center rounded-full px-5 text-sm font-semibold transition-colors sm:inline-flex",
                solid ? "text-navy-800 hover:bg-navy-800/5" : "text-white hover:bg-white/10",
              )}
            >
              Get help
            </Link>
            <Link
              href="/get-involved#donate"
              className="hidden min-h-11 items-center rounded-full bg-gold-500 px-5 text-sm font-semibold text-navy-900 shadow-soft transition-colors hover:bg-gold-300 sm:inline-flex"
            >
              Support our work
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={clsx(
                "grid size-11 place-items-center rounded-full lg:hidden",
                solid ? "text-navy-800 hover:bg-navy-800/5" : "text-white hover:bg-white/10",
              )}
            >
              {open ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-20 bottom-0 overflow-y-auto bg-paper lg:hidden"
          >
            <nav aria-label="Mobile" className="container-x flex flex-col py-6">
              {[{ href: "/", label: "Home" }, ...nav].map((item, i) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.03 * i }}
                >
                  <Link
                    href={item.href}
                    className="flex items-center justify-between border-b border-line py-4 font-display text-2xl text-navy-900"
                  >
                    {item.label}
                    {pathname === item.href ? <span className="size-2 rounded-full bg-gold-500" /> : null}
                  </Link>
                </motion.div>
              ))}
              <div className="mt-8 grid gap-3">
                <Link href="/get-help" className="flex min-h-13 items-center justify-center rounded-full bg-navy-800 font-semibold text-white">
                  Get help — it’s confidential
                </Link>
                <Link
                  href="/get-involved#donate"
                  className="flex min-h-13 items-center justify-center rounded-full bg-gold-500 font-semibold text-navy-900"
                >
                  Support our work
                </Link>
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
