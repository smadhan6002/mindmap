import { useCallback, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { images } from "./images";

const items = [
  { src: images.story, alt: "Story time circle at Mindmap Preschool", caption: "Story Time" },
  { src: images.art, alt: "Children painting during art class", caption: "Art Class" },
  { src: images.play, alt: "Indoor play area with slide and wall murals", caption: "Indoor Play Zone" },
  { src: images.mat, alt: "Skill-based learning mat activities", caption: "Activity Mats" },
  { src: images.lunch, alt: "Children enjoying lunch together", caption: "Lunch Together" },
  { src: images.outdoor, alt: "Outdoor playground fun", caption: "Outdoor Fun" },
  { src: images.gallery8, alt: "Block building in the classroom", caption: "Block Play" },
  { src: images.poster, alt: "Mindmap Preschool admissions 2026-2027 poster", caption: "Admissions 2026–27" },
];

// Duplicate items to create a seamless infinite loop
const loopItems = [...items, ...items];

export function Gallery() {
  const [paused, setPaused] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Open lightbox — map the looped index back to the original item index
  const openLightbox = useCallback((loopIdx: number) => {
    setLightbox(loopIdx % items.length);
  }, []);

  const closeLightbox = useCallback(() => setLightbox(null), []);

  // ESC key closes lightbox; lock scroll when open
  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, closeLightbox]);

  return (
    <section id="gallery" className="py-20 md:py-28 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading
          eyebrow="Gallery"
          title="Little Moments, Big Smiles"
          subtitle="A peek into everyday life at Mindmap Preschool."
        />
      </div>

      {/* Scrolling strip — full width, clips overflow */}
      <div
        className="relative mt-8 w-full overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {/* Fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-background to-transparent" />

        <div
          ref={trackRef}
          className={`gallery-track${paused ? " gallery-track-paused" : ""}`}
        >
          {loopItems.map((item, i) => (
            <button
              key={`${item.caption}-${i}`}
              type="button"
              onClick={() => openLightbox(i)}
              aria-label={`View ${item.caption}`}
              className="group relative mx-2 shrink-0 overflow-hidden rounded-2xl shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{ width: "clamp(200px, 28vw, 340px)", height: "clamp(150px, 21vw, 255px)" }}
            >
              <img
                src={item.src}
                alt={item.alt}
                loading={i < 4 ? "eager" : "lazy"}
                className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
              <span className="font-display absolute bottom-3 left-4 translate-y-2 text-sm font-bold text-primary-foreground opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                {item.caption}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/90 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          {/* Close button */}
          <button
            type="button"
            aria-label="Close preview"
            onClick={closeLightbox}
            className="absolute right-4 top-4 flex size-11 items-center justify-center rounded-full bg-card/20 text-primary-foreground transition-colors hover:bg-card/35"
          >
            <X className="size-6" />
          </button>

          {/* Image — stop propagation so clicking image doesn't close */}
          <figure
            className="flex max-h-full max-w-full flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={items[lightbox].src}
              alt={items[lightbox].alt}
              className="max-h-[82vh] max-w-[92vw] rounded-2xl object-contain shadow-card"
            />
            <figcaption className="font-display mt-3 text-center text-sm font-bold text-primary-foreground">
              {items[lightbox].caption}
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
