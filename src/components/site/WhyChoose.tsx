import { useEffect, useRef, useState } from "react";
import { Heart, Palette, ShieldCheck, Users } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

function useCountUp(target: number, start: boolean, duration = 1600) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, target, duration]);
  return value;
}

interface StatCardProps {
  icon: typeof Users;
  target?: number;
  suffix?: string;
  title: string;
  desc: string;
  tint: string;
  delay: number;
}

function StatCard({ icon: Icon, target, suffix, title, desc, tint, delay }: StatCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const count = useCountUp(target ?? 0, inView);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <Reveal delay={delay}>
      <div
        ref={ref}
        className="group h-full rounded-3xl bg-card p-8 text-center shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-glow"
      >
        <span
          className={`mx-auto flex size-16 items-center justify-center rounded-2xl ${tint} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
        >
          <Icon className="size-8" />
        </span>
        {target ? (
          <p className="font-display mt-5 text-4xl font-extrabold text-foreground">
            {count}
            <span className="text-primary">{suffix}</span>
          </p>
        ) : null}
        <h3 className={`font-display ${target ? "mt-1 text-base" : "mt-5 text-xl"} font-bold`}>{title}</h3>
        <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
      </div>
    </Reveal>
  );
}

export function WhyChoose() {
  return (
    <section id="why" className="relative overflow-hidden py-20 md:py-28">
      <div className="animate-blob pointer-events-none absolute -right-32 top-10 size-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          eyebrow="Why Mindmap?"
          title="Why Parents Choose Mindmap"
          subtitle="A warm, safe and joyful space where every child is celebrated — and every parent has complete peace of mind."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            icon={Users}
            target={50}
            suffix="+"
            title="Happy Kids"
            desc="Little learners growing with us every single day."
            tint="bg-primary/10 text-primary"
            delay={0}
          />
          <StatCard
            icon={ShieldCheck}
            target={100}
            suffix="%"
            title="Safe Campus"
            desc="CCTV monitored, hygienic and child-proofed spaces."
            tint="bg-success/10 text-success"
            delay={120}
          />
          <StatCard
            icon={Palette}
            title="Activity Based Learning"
            desc="Hands-on play that builds motor skills, language and confidence."
            tint="bg-accent/15 text-accent-foreground"
            delay={240}
          />
          <StatCard
            icon={Heart}
            title="Individual Attention"
            desc="Small groups so every child gets the care they deserve."
            tint="bg-secondary/10 text-secondary"
            delay={360}
          />
        </div>
      </div>
    </section>
  );
}
