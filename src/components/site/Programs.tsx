import { Blocks, BookOpen, GraduationCap, Home, Rainbow } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { Button } from "@/components/ui/button";

const programs = [
  {
    icon: Blocks,
    title: "Play Group",
    age: "1.5 – 2.5 years",
    desc: "Gentle first steps into learning through sensory play, music and movement.",
    tint: "bg-primary/10 text-primary",
    bar: "bg-primary",
  },
  {
    icon: Rainbow,
    title: "Nursery",
    age: "2.5 – 3.5 years",
    desc: "Language, rhymes and social skills bloom in a joyful, colourful classroom.",
    tint: "bg-secondary/10 text-secondary",
    bar: "bg-secondary",
  },
  {
    icon: BookOpen,
    title: "Junior KG",
    age: "3.5 – 4.5 years",
    desc: "Phonics, pre-writing and number fun build strong school readiness.",
    tint: "bg-accent/15 text-accent-foreground",
    bar: "bg-accent",
  },
  {
    icon: GraduationCap,
    title: "Senior KG",
    age: "4.5 – 5.5 years",
    desc: "Confident readers and writers, fully prepared for big school.",
    tint: "bg-success/10 text-success",
    bar: "bg-success",
  },
  {
    icon: Home,
    title: "Day Care",
    age: "All ages",
    desc: "A safe, loving second home with meals, naps and supervised play.",
    tint: "bg-primary/10 text-primary",
    bar: "bg-gradient-brand",
  },
];

export function Programs() {
  return (
    <section id="programs" className="bg-gradient-soft relative overflow-hidden py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          eyebrow="Our Programs"
          title="A Program for Every Little Star"
          subtitle="Age-appropriate curriculum designed around play, curiosity and joyful discovery."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {programs.map((p, i) => (
            <Reveal key={p.title} delay={i * 100} className={i === 4 ? "sm:col-span-2 lg:col-span-1" : ""}>
              <div className="group relative h-full overflow-hidden rounded-3xl bg-card p-8 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-glow">
                <span className={`absolute inset-x-0 top-0 h-1.5 ${p.bar}`} />
                <span
                  className={`flex size-16 items-center justify-center rounded-2xl ${p.tint} transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}
                >
                  <p.icon className="size-8" />
                </span>
                <h3 className="font-display mt-5 text-xl font-bold">{p.title}</h3>
                <span className="mt-1 inline-block rounded-full bg-muted px-3 py-1 text-xs font-bold text-muted-foreground">
                  {p.age}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              </div>
            </Reveal>
          ))}
          <Reveal delay={500}>
            <div className="bg-gradient-brand flex h-full flex-col items-start justify-center rounded-3xl p-8 shadow-glow">
              <h3 className="font-display text-xl font-extrabold text-primary-foreground">
                Not sure which program fits?
              </h3>
              <p className="mt-2 text-sm text-primary-foreground/85">
                Visit our campus and let us guide you to the perfect start for your child.
              </p>
              <Button asChild variant="heroOutline" className="mt-5 rounded-full px-6">
                <a href="#contact">Talk to Us</a>
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
