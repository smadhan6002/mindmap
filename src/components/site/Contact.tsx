import { Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { SectionHeading } from "./SectionHeading";
import { Reveal } from "./Reveal";
import { SITE, waLink } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="bg-gradient-soft relative overflow-hidden py-20 md:py-28">
      <div className="animate-blob pointer-events-none absolute -left-24 top-16 size-80 rounded-full bg-primary/5 blur-3xl" />
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Begin Your Child's Journey Today"
          subtitle="Give us a call, send a WhatsApp message, or drop by — we'd love to meet you and your little one."
        />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <Reveal delay={100}>
            <a
              href={`tel:+91${SITE.phone1}`}
              className="group block h-full rounded-3xl bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                <Phone className="size-6" />
              </span>
              <p className="font-display mt-4 text-sm font-bold">Call Us</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {SITE.phone1}
                <br />
                {SITE.phone2}
              </p>
            </a>
          </Reveal>
          <Reveal delay={180}>
            <a
              href={waLink("Hi Mindmap Preschool! I'd like to schedule a campus visit.")}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full rounded-3xl bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-success/10 text-success transition-transform duration-300 group-hover:scale-110">
                <WhatsAppIcon className="size-6" />
              </span>
              <p className="font-display mt-4 text-sm font-bold">WhatsApp</p>
              <p className="mt-1 text-sm text-muted-foreground">Quick replies, 9am – 6pm</p>
            </a>
          </Reveal>
          <Reveal delay={260}>
            <a
              href={`mailto:${SITE.email}`}
              className="group block h-full rounded-3xl bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
            >
              <span className="flex size-12 items-center justify-center rounded-2xl bg-secondary/10 text-secondary transition-transform duration-300 group-hover:scale-110">
                <Mail className="size-6" />
              </span>
              <p className="font-display mt-4 text-sm font-bold">Email</p>
              <p className="mt-1 break-all text-sm text-muted-foreground">{SITE.email}</p>
            </a>
          </Reveal>
          <Reveal delay={340}>
            <div className="group h-full rounded-3xl bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-accent/15 text-accent-foreground transition-transform duration-300 group-hover:scale-110">
                <MapPin className="size-6" />
              </span>
              <p className="font-display mt-4 text-sm font-bold">Visit Us</p>
              <p className="mt-1 text-sm text-muted-foreground">{SITE.address}</p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={420} className="mt-8">
          <div className="w-full overflow-hidden rounded-3xl shadow-card" style={{ height: "clamp(280px, 45vw, 480px)" }}>
            <iframe
              title="Mindmap Preschool location on Google Maps"
              src={SITE.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
              allowFullScreen
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
