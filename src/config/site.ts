// file: src/config/site.ts
// NEHA ARORA — THE ATELIER · single source of truth for copy, navigation, contact.
// Every contact field is a PLACEHOLDER. Replace with client-verified data before launch.
// Nothing here claims real brand history, awards, testimonials or availability.

export const site = {
  name: "NEHA ARORA",
  wordmark: "NEHA ARORA",
  notion: "THE ATELIER",
  /** One-line positioning. Concept copy — not a verified brand statement. */
  statement:
    "An independent website concept created as a design proposal. Not an official brand website.",
  description:
    "NEHA ARORA — The Atelier. Bespoke couture, personal styling and private consultations. An expression of individuality, brought to life through thoughtful design and refined craftsmanship.",
  /** PLACEHOLDER contact details — client to approve before launch. */
  contact: {
    email: "studio@nehaarora.example",
    phone: "+91 00000 00000",
    whatsapp: "910000000000", // digits only, international format, for wa.me
    instagram: "https://instagram.com/", // PLACEHOLDER handle
    instagramHandle: "@nehaarora.atelier",
    location: "Location to be confirmed — Mumbai, India", // PLACEHOLDER
  },
  url: "https://neha-arora.example", // PLACEHOLDER domain
  /** Static year for the concept — avoids a prerender-time Date() in the
   *  client footer. Update at relaunch. */
  year: 2026,
} as const;

export const nav = [
  { label: "Home", href: "#home" },
  { label: "Collections", href: "#collections" },
  { label: "The Atelier", href: "#atelier" },
  { label: "Our Story", href: "#story" },
] as const;

export const hero = {
  eyebrow: "Bespoke Couture · By Appointment",
  headline: "Elegance, Crafted Around You.",
  supporting:
    "An expression of individuality, brought to life through thoughtful design, refined craftsmanship and the art of bespoke fashion.",
  primaryCta: { label: "Explore Collections", href: "#collections" },
  secondaryCta: { label: "Discover the Atelier", href: "#atelier" },
} as const;

export const brandIntro = {
  heading: "Beyond Fashion. An Expression of You.",
  body: "Every creation begins with an idea, a feeling and an individual story. Discover an approach to fashion where thoughtful details, personal expression and refined design come together.",
  note: "Concept copy for demonstration purposes.",
} as const;

export type Chapter = {
  index: string;
  title: string;
  description: string;
  image: string;
  alt: string;
};

export const chapters: Chapter[] = [
  {
    index: "I",
    title: "Bridal Couture",
    description: "Designed for moments that deserve to be remembered.",
    image: "chapter-bridal",
    alt: "Bride in ivory couture bridal wear with hand embroidery",
  },
  {
    index: "II",
    title: "Contemporary Elegance",
    description: "Modern silhouettes with a timeless sensibility.",
    image: "chapter-contemporary",
    alt: "Model in a contemporary designer ensemble, studio light",
  },
  {
    index: "III",
    title: "Bespoke Creations",
    description: "Personal expression, thoughtfully brought to life.",
    image: "chapter-bespoke",
    alt: "Model in a bespoke couture creation with sculptural detail",
  },
];

export const craft = {
  heading: "Where Every Detail Tells a Story.",
  body: "Embroidery, texture, finishing and tailoring — the quiet details that give a garment its character. Observed closely, they read like handwriting.",
  note: "Illustrative imagery. Specific techniques and processes to be confirmed with the client.",
  figures: [
    { value: "3", label: "Fittings per commission", note: "illustrative" },
    { value: "100%", label: "Hand-finished detail", note: "illustrative" },
    { value: "01", label: "Atelier, one maker", note: "illustrative" },
  ],
} as const;

export const process = {
  eyebrow: "THE ATELIER EXPERIENCE",
  heading: "Every detail begins with a conversation.",
  body: "From the first conversation to the final fitting, every creation is shaped around individuality, craftsmanship and a distinct sense of style.",
  steps: [
    {
      index: "01",
      title: "Discover",
      description:
        "Understanding your vision, personal style, occasion and the details that make your story unique.",
      image: "step-discover",
    },
    {
      index: "02",
      title: "Personalize",
      description:
        "Exploring silhouettes, exquisite fabrics, intricate details and thoughtful design possibilities.",
      image: "step-personalize",
    },
    {
      index: "03",
      title: "Create",
      description:
        "Bringing your vision to life through meticulous craftsmanship, refinement and a final fitting.",
      image: "step-create",
    },
  ],
  cta: {
    heading: "YOUR STORY, YOUR SILHOUETTE.",
    text: "Begin your bespoke experience with a private consultation.",
    button: "REQUEST A PRIVATE APPOINTMENT",
    href: "#consultation",
  },
} as const;

export const consultation = {
  heading: "Something Beautiful Begins With You.",
  body: "Discover a more personal approach to dressing. Connect with the atelier to discuss your vision and explore bespoke possibilities.",
  cta: "Request a Private Consultation",
  occasions: [
    "Bridal",
    "Reception",
    "Engagement",
    "Festive",
    "Occasion wear",
    "Other",
  ],
  disclosure:
    "This form opens WhatsApp with your details pre-filled. No booking system is connected to this concept site.",
  fields: {
    name: "Your name",
    phone: "Phone number",
    occasion: "Occasion",
    message: "Optional message",
  },
} as const;

export const footer = {
  statement:
    "Bespoke couture, personal styling and private appointments. The Atelier of NEHA ARORA — concept demonstration.",
  disclosure:
    "Independent website concept created as a design proposal. Not an official brand website.",
} as const;