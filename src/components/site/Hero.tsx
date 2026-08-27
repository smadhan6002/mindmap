import { ChevronDown, GraduationCap, Home, Puzzle, ShieldCheck, Star } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { Button } from "@/components/ui/button";
import { images } from "./images";
import { Reveal } from "./Reveal";
import { WA_DEFAULT } from "@/lib/site";

const trustBadges = [
  { icon: ShieldCheck, label: "Safe Environment" },
  { icon: GraduationCap, label: "Experienced Teachers" },
  { icon: Puzzle, label: "Activity Based Learning" },
  { icon: Home, label: "Day Care Available" },
];

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <img
        src={images.hero}
        alt="Happy children playing with blocks at Mindmap Preschool"
        width={1920}
        height={1152}
        fetchPriority="high"
        className="absolute inset-0 size-full object-cover"
      />
      <div className="bg-hero-overlay absolute inset-0" />

      {/* Floating blobs */}
      <div className="animate-blob pointer-events-none absolute -left-20 top-24 size-72 rounded-full bg-secondary/30 blur-3xl" />
      <div className="animate-blob pointer-events-none absolute -right-16 bottom-32 size-80 rounded-full bg-accent/25 blur-3xl [animation-delay:3s]" />
      <div className="animate-float pointer-events-none absolute left-[12%] top-[30%] hidden size-14 rounded-2xl bg-accent/80 shadow-glow md:block" />
      <div className="animate-float-slow pointer-events-none absolute right-[14%] top-[24%] hidden size-10 rounded-full bg-secondary/80 shadow-glow md:block" />
      <div className="animate-float-slow pointer-events-none absolute bottom-[26%] left-[18%] hidden size-8 rounded-full bg-success/80 md:block" />

      <div className="container relative z-10 mx-auto px-4 py-32 text-center md:px-6">
        <Reveal>
          <span className="glass-dark inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-primary-foreground">
            <Star className="size-4 fill-accent text-accent" />
            Karasangal&apos;s Premium Early Learning Centre
          </span>
        </Reveal>

        <Reveal delay={120}>
          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight text-primary-foreground md:text-6xl lg:text-7xl">
            Admissions Open{" "}
            <span className="relative inline-block">
              <span className="bg-gradient-warm bg-clip-text text-transparent">2026–2027</span>
            </span>
          </h1>
        </Reveal>

        <Reveal delay={240}>
          <p className="mx-auto mt-6 max-w-2xl text-lg font-semibold text-primary-foreground/85 md:text-2xl">
            Nurturing Young Minds Through Play, Creativity &amp; Discovery
          </p>
        </Reveal>

        <Reveal delay={360}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button asChild variant="hero" size="xl" className="w-full sm:w-auto">
              <a href="#contact">
                <GraduationCap className="!size-5" />
                Enroll Now
              </a>
            </Button>
            <Button asChild variant="whatsapp" size="xl" className="w-full sm:w-auto">
              <a href={WA_DEFAULT} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="!size-5" />
                WhatsApp Us
              </a>
            </Button>
          </div>
        </Reveal>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 md:gap-4">
          {trustBadges.map((b, i) => (
            <Reveal key={b.label} delay={480 + i * 120}>
              <span className="glass-dark flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold text-primary-foreground transition-transform duration-300 hover:scale-105">
                <b.icon className="size-4 text-accent" />
                {b.label}
              </span>
            </Reveal>
          ))}
        </div>
      </div>

      <a
        href="#why"
        aria-label="Scroll down"
        className="absolute bottom-6 left-1/2 z-10 -translate-x-1/2 text-primary-foreground/70 transition-colors hover:text-primary-foreground"
      >
        <ChevronDown className="size-8 animate-bounce" />
      </a>
    </section>
  );
}
