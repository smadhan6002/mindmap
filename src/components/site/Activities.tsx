import { Music, Paintbrush, Pencil, BookOpenText, Calculator, Drama, Mic, TreePine } from "lucide-react";
import { Reveal } from "./Reveal";
import { images } from "./images";

const activities = [
  { icon: Mic, label: "Phonics & Rhymes", tint: "bg-primary/10 text-primary" },
  { icon: Paintbrush, label: "Art & Craft", tint: "bg-accent/15 text-accent-foreground" },
  { icon: Music, label: "Music & Dance", tint: "bg-secondary/10 text-secondary" },
  { icon: Pencil, label: "Pre-Writing Skills", tint: "bg-success/10 text-success" },
  { icon: Calculator, label: "Abacus", tint: "bg-primary/10 text-primary" },
  { icon: BookOpenText, label: "Storytelling", tint: "bg-accent/15 text-accent-foreground" },
  { icon: Drama, label: "Role Play & Yoga", tint: "bg-secondary/10 text-secondary" },
  { icon: TreePine, label: "Outdoor Games", tint: "bg-success/10 text-success" },
];

export function Activities() {
  return (
    <section id="activities" className="relative overflow-hidden py-20 md:py-28">
      <div className="animate-blob pointer-events-none absolute -left-32 bottom-0 size-96 rounded-full bg-secondary/5 blur-3xl" />
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <span className="inline-block rounded-full bg-primary/10 px-4 py-1.5 text-sm font-bold text-primary">
                Learning Activities
              </span>
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight md:text-4xl">
                Learning That Feels Like Play
              </h2>
              <p className="mt-4 mb-8 text-muted-foreground md:text-lg">
                Every day at Mindmap is packed with hands-on activities that develop fine motor
                skills, language, imagination and confidence — all through the magic of play.
              </p>
            </Reveal>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {activities.map((a, i) => (
                <Reveal key={a.label} delay={i * 80}>
                  <div className="flex items-center gap-3 rounded-2xl bg-card p-4 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card">
                    <span className={`flex size-11 shrink-0 items-center justify-center rounded-xl ${a.tint}`}>
                      <a.icon className="size-5" />
                    </span>
                    <span className="text-sm font-bold">{a.label}</span>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal delay={200}>
            <div className="relative">
              <div className="animate-float pointer-events-none absolute -left-6 -top-6 size-24 rounded-3xl bg-accent/20 blur-xl" />
              <img
                src={images.mat}
                alt="Children exploring the Mindmap activity learning mat"
                width={1080}
                height={1080}
                loading="lazy"
                className="relative w-full rounded-3xl object-cover shadow-card transition-transform duration-500 hover:scale-[1.02]"
              />
              <div className="glass absolute -bottom-6 left-6 right-6 rounded-2xl p-4 shadow-card md:left-10 md:right-auto md:w-72">
                <p className="font-display text-sm font-extrabold">Skill-Zone Learning Mats</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Fine motor • Sensory • Language &amp; imagination
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
