import { Heart, Mail, MapPin, Phone } from "lucide-react";
import { SITE } from "@/lib/site";
import { images } from "./images";

const quickLinks = [
  { label: "Why Us", href: "#why" },
  { label: "Programs", href: "#programs" },
  { label: "Facilities", href: "#facilities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const programs = ["Play Group", "Nursery", "Junior KG", "Senior KG", "Day Care"];

export function Footer() {
  return (
    <footer className="bg-footer text-footer-foreground">
      <div className="container mx-auto px-4 py-16 md:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <img
                src={images.logo}
                alt="Mindmap Preschool Logo"
                className="size-10 object-contain"
              />
              <span className="leading-tight">
                <span className="font-display block text-lg font-extrabold">Mindmap</span>
                <span className="block text-[11px] font-bold uppercase tracking-[0.2em] opacity-70">
                  Preschool
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed opacity-75">
              “{SITE.tagline}.” A premium early learning centre in Karasangal where children learn
              through play, creativity and discovery.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-widest opacity-90">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5">
              {quickLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm opacity-75 transition-opacity hover:opacity-100">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-widest opacity-90">
              Programs
            </h3>
            <ul className="mt-4 space-y-2.5">
              {programs.map((p) => (
                <li key={p}>
                  <a href="#programs" className="text-sm opacity-75 transition-opacity hover:opacity-100">
                    {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-extrabold uppercase tracking-widest opacity-90">
              Contact
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5 opacity-75">
                <MapPin className="mt-0.5 size-4 shrink-0" />
                {SITE.address}
              </li>
              <li>
                <a
                  href={`tel:+91${SITE.phone1}`}
                  className="flex items-center gap-2.5 opacity-75 transition-opacity hover:opacity-100"
                >
                  <Phone className="size-4 shrink-0" />
                  {SITE.phone1} / {SITE.phone2}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-2.5 break-all opacity-75 transition-opacity hover:opacity-100"
                >
                  <Mail className="size-4 shrink-0" />
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-footer-foreground/15 pt-6 text-xs opacity-70 md:flex-row">
          <p>© {new Date().getFullYear()} Mindmap Preschool, Karasangal. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Made with <Heart className="size-3.5 fill-destructive text-destructive" /> for little learners
          </p>
        </div>

        {/* DOMINOVA credit */}
        <div className="mt-4 flex items-center justify-center gap-1.5 border-t border-footer-foreground/10 pt-4 text-xs opacity-60">
          <span>Website Created By •</span>
          <a
            href="https://www.instagram.com/dominova.tech?igsi=MTNqNG83Z2RxMmkzbg%3D%3D"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 font-extrabold uppercase tracking-widest transition-opacity hover:opacity-100"
            aria-label="DOMINOVA on Instagram"
          >
            DOMINOVA
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="size-3.5 shrink-0"
              aria-hidden="true"
            >
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
