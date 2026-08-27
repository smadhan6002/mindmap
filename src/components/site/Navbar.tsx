import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { images } from "./images";

const links = [
  { label: "Home", href: "#home" },
  { label: "Why Us", href: "#why" },
  { label: "Programs", href: "#programs" },
  { label: "Facilities", href: "#facilities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled ? "glass shadow-soft py-2" : "bg-transparent py-4",
      )}
    >
      <div className="container mx-auto flex items-center justify-between px-4 md:px-6">
        <a href="#home" className="flex items-center gap-2.5">
          <img
            src={images.logo}
            alt="Mindmap Preschool Logo"
            className="size-10 object-contain"
          />
          <span className="leading-tight">
            <span
              className={cn(
                "block font-display text-lg font-extrabold tracking-tight transition-colors",
                scrolled ? "text-foreground" : "text-primary-foreground",
              )}
            >
              Mindmap
            </span>
            <span
              className={cn(
                "block text-[11px] font-bold uppercase tracking-[0.2em] transition-colors",
                scrolled ? "text-primary" : "text-primary-foreground/80",
              )}
            >
              Preschool
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-bold transition-colors",
                scrolled
                  ? "text-foreground/80 hover:bg-primary/10 hover:text-primary"
                  : "text-primary-foreground/90 hover:bg-primary-foreground/15 hover:text-primary-foreground",
              )}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <Button asChild variant="hero" className="rounded-full px-6">
            <a href="#contact">Enroll Now</a>
          </Button>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "flex size-10 items-center justify-center rounded-xl transition-colors lg:hidden",
            scrolled ? "text-foreground hover:bg-primary/10" : "text-primary-foreground hover:bg-primary-foreground/15",
          )}
        >
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>

      {open ? (
        <div className="glass mx-4 mt-2 rounded-2xl p-4 shadow-card lg:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-bold text-foreground/80 transition-colors hover:bg-primary/10 hover:text-primary"
              >
                {l.label}
              </a>
            ))}
            <Button asChild variant="hero" className="mt-2 rounded-full">
              <a href="#contact" onClick={() => setOpen(false)}>
                Enroll Now
              </a>
            </Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
