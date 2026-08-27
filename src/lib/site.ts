export const SITE = {
  name: "Mindmap Preschool",
  tagline: "Nurturing minds, cultivating futures",
  phone1: "8056411565",
  phone2: "8667286449",
  whatsapp: "918056411565",
  email: "mindmapkidschool@gmail.com",
  address: "No: 12, ARK Nagar, 1st Street, Opposite to Ruby Builders, Karasangal – 601301",
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.9484!2d80.0530278!3d12.8957593!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a52f59317f36fb3%3A0x6ff0824feff560fb!2sMindmap%20Preschool!5e0!3m2!1sen!2sin!4v1234567890",
};

export const waLink = (message: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

export const WA_DEFAULT = waLink(
  "Hi Mindmap Preschool! I'd like to know more about admissions for 2026–2027.",
);
