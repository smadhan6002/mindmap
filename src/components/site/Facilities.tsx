import {
  BookOpen,
  Camera,
  Home,
  MonitorPlay,
  Palette,
  Blocks,
  Sparkles,
  TreePine,
} from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";

const facilities = [
  { icon: MonitorPlay, title: "Smart Learning", desc: "Interactive, screen-smart classrooms" },
  { icon: Palette, title: "Art & Craft", desc: "Creative corners for tiny artists" },
  { icon: BookOpen, title: "Reading Corner", desc: "A cosy nook full of picture books" },
  { icon: Blocks, title: "Indoor Activities", desc: "Spacious indoor play areas" },
  { icon: TreePine, title: "Outdoor Play", desc: "Safe slides, swings & open space" },
  { icon: Camera, title: "CCTV Security", desc: "Campus monitored round the clock" },
  { icon: Home, title: "Day Care", desc: "Extended care with meals & naps" },
  { icon: Sparkles, title: "Hygiene & Safety", desc: "Sanitised, child-proofed spaces" },
];

const tints = [
  "bg-primary/10 text-primary",
  "bg-secondary/10 text-secondary",
  "bg-accent/15 text-accent-foreground",
  "bg-success/10 text-success",
];

export function Facilities() {
  return (
    <section id="facilities" className="bg-gradient-soft py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          eyebrow="Our Facilities"
          title="Everything Your Child Needs to Thrive"
          subtitle="Premium infrastructure thoughtfully designed for safety, comfort and curiosity."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {facilities.map((f, i) => (
            <Reveal key={f.title} delay={(i % 4) * 100}>
              <div className="group h-full rounded-3xl bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-2 hover:shadow-glow">
                <span
                  className={`flex size-14 items-center justify-center rounded-2xl ${tints[i % 4]} transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6`}
                >
                  <f.icon className="size-7" />
                </span>
                <h3 className="font-display mt-4 text-base font-bold">{f.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
