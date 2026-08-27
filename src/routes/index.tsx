import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { WhyChoose } from "@/components/site/WhyChoose";
import { Programs } from "@/components/site/Programs";
import { Activities } from "@/components/site/Activities";
import { Facilities } from "@/components/site/Facilities";
import { Gallery } from "@/components/site/Gallery";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { FloatingButtons } from "@/components/site/FloatingButtons";

const SITE_URL = "https://pre-play-school.vercel.app/";
const title = "Mindmap Preschool - Karasangal";
const description =
  "Premium preschool & day care in Karasangal. Play Group, Nursery, Jr KG, Sr KG with activity-based learning, safe campus & caring teachers. Enroll for 2026–27!";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:image", content: `${SITE_URL}favicon.png` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: `${SITE_URL}favicon.png` },
    ],
    links: [
      { rel: "canonical", href: SITE_URL },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Preschool",
          name: "Mindmap Preschool",
          url: SITE_URL,
          logo: `${SITE_URL}favicon.png`,
          image: `${SITE_URL}favicon.png`,
          slogan: "Nurturing Young Minds Through Play, Creativity & Discovery",
          telephone: "+918056411565",
          email: "mindmapkidschool@gmail.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "No: 12, ARK Nagar, 1st Street, Opposite to Ruby Builders",
            addressLocality: "Karasangal",
            postalCode: "601301",
            addressCountry: "IN",
          },
          sameAs: [SITE_URL],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Mindmap Preschool",
          url: SITE_URL,
          logo: `${SITE_URL}favicon.png`,
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Mindmap Preschool",
          url: SITE_URL,
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <h1 className="sr-only">
          Mindmap Preschool Karasangal — Admissions Open 2026–2027
        </h1>
        <Hero />
        <WhyChoose />
        <Programs />
        <Activities />
        <Facilities />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <FloatingButtons />
    </div>
  );
}
