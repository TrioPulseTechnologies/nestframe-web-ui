export interface Project {
  slug: string;
  title: string;
  category: string;
  short: string;
  cover: string;
  subtitle: string;
  location: string;
  year: string;
  area: string;
  budget: string;
  duration: string;
  completed: string;
  storyTitle: string;
  content: string;
  images: string[];
  materials: string[];
  beforeImage: string;
  afterImage: string;
}

export const projects: Project[] = [
  {
    slug: "the-havelock-residence",
    title: "The Havelock Residence",
    category: "Residential Signature",
    short: "A calm, sculptural home with tailored luxury and layered materials.",
    cover: "/images/projects/havelok/havelok_residency.png",
    subtitle:
      "A sophisticated family residence blending natural materials, architectural lighting, and bespoke detailing into a timeless living environment.",
    location: "London, United Kingdom",
    year: "2025",
    area: "3,200 sq ft",
    budget: "$2.5M",
    duration: "18 months",
    completed: "2025",
    storyTitle: "A layered residence shaped around light and calm",
    content:
      "The Havelock Residence balances architectural drama with intimate lived-in comfort. Every space is carefully composed to emphasize texture, proportion, and material harmony, from sculptural joinery to soft stone finishes.",
    images: [
      "/images/projects/havelok/havelok_residency_detail_1.png",
      "/images/projects/havelok/havelok_residency_detail_2.png",
      "/images/projects/havelok/havelok_residency_detail_3.png",
      "/images/projects/havelok/havelok_residency_detail_4.png",
    ],
    materials: [
      "Italian Travertine",
      "European Oak",
      "Brushed Brass",
      "Natural Linen",
      "Microcement",
    ],
    beforeImage: "/images/projects/havelok/havelok_residency_before.png",
    afterImage: "/images/projects/havelok/havelok_residency.png",
  },
    {
    slug: "gallery-apartment",
    title: "Gallery Apartment",
    category: "Urban Showcase",
    short: "A polished city apartment with artful proportions and quiet luxury.",
    cover: "/images/luxury-room-updated.png",
    subtitle:
      "An urban apartment that feels curated, polished, and expressive through restrained materials and sculptural form.",
    location: "New York, New York",
    year: "2024",
    area: "1,500 sq ft",
    budget: "$1.4M",
    duration: "10 months",
    completed: "2024",
    storyTitle: "A gallery-like apartment with quiet elegance",
    content:
      "Gallery Apartment elevates compact city living through thoughtful proportion and layered materiality. Every detail is composed to feel refined and cohesive.",
    images: [
      "/images/projects/gallery/gallery_detail_1.png",
      "/images/projects/gallery/gallery_detail_2.png",
      "/images/projects/gallery/gallery_detail_3.png",
      "/images/projects/gallery/gallery_detail_4.png",
    ],
    materials: [
      "Soft Plaster",
      "Warm Ash",
      "Smoked Bronze",
      "Italian Linen",
      "Satin Stone",
    ],
    beforeImage: "/images/empty-room-updated.png",
    afterImage: "/images/luxury-room-updated.png",
  },
  {
    slug: "maison-astral",
    title: "Maison Astral",
    category: "Boutique Hospitality",
    short: "An intimate guesthouse concept with velvet accents and polished surfaces.",
    cover: "/images/projects/maison/maison.png",
    subtitle:
      "A boutique hospitality project defined by rich textures, warm lighting, and bespoke interiors that feel personal and luxurious.",
    location: "Paris, France",
    year: "2024",
    area: "2,100 sq ft",
    budget: "$1.8M",
    duration: "14 months",
    completed: "2024",
    storyTitle: "A hospitality suite designed for an elevated guest experience",
    content:
      "Maison Astral invites guests into a refined environment where layered fabrics and echoing light create a sense of calm. The design merges polished surfaces with soft details for a welcoming boutique retreat.",
    images: [
      "/images/projects/maison/maison_detail_1.png",
      "/images/projects/maison/maison_detail_2.png",
      "/images/projects/maison/maison_detail_3.png",
      "/images/projects/maison/maison_detail_4.png",
    ],
    materials: [
      "Velvet Upholstery",
      "Smoked Oak",
      "Soft Marble",
      "Antique Brass",
      "Silk Drapery",
    ],
    beforeImage: "/images/projects/maison/maison_before.png",
    afterImage: "/images/projects/maison/maison.png",
  },
  {
    slug: "riverside-atelier",
    title: "Riverside Atelier",
    category: "Live-Work Studio",
    short: "A luminous loft with clever storage and refined creative zones.",
    cover: "/images/projects/riverside/riverside.png",
    subtitle:
      "A live-work studio that blends generous natural light with tailored storage and serene materials for a calm creative home.",
    location: "Brooklyn, New York",
    year: "2025",
    area: "1,800 sq ft",
    budget: "$1.2M",
    duration: "12 months",
    completed: "2025",
    storyTitle: "A loft that feels both practical and poetic",
    content:
      "Riverside Atelier uses a restrained palette and refined details to support everyday living and creative work. The interior layers tactile materials with considered lighting to define each zone.",
    images: [
      "/images/projects/riverside/riverside_detail_1.png",
      "/images/projects/riverside/riverside_detail_2.png",
      "/images/projects/riverside/riverside_detail_3.png",
      "/images/projects/riverside/riverside_detail_4.png",
    ],
    materials: [
      "Soft Walnut",
      "Raw Plaster",
      "Warm Leather",
      "Textured Linen",
      "Blackened Steel",
    ],
    beforeImage: "/images/projects/riverside/riverside_before.png",
    afterImage: "/images/projects/riverside/riverside.png",
  },
  // {
  //   slug: "the-ember-loft",
  //   title: "The Ember Loft",
  //   category: "Penthouse Interior",
  //   short: "A city retreat with warm metals, fireplaces, and polished textures.",
  //   cover: "/images/empty-room.png",
  //   subtitle:
  //     "A penthouse interior designed around intimate lounge moments, warm detailing, and luxurious, tactile finishes.",
  //   location: "San Francisco, California",
  //   year: "2025",
  //   area: "2,400 sq ft",
  //   budget: "$2.1M",
  //   duration: "16 months",
  //   completed: "2025",
  //   storyTitle: "A refined rooftop retreat with luminous atmosphere",
  //   content:
  //     "The Ember Loft is built around comfort and refined craftsmanship, pairing rich metals with soft textiles and custom millwork. The outcome feels polished, layered, and quietly sumptuous.",
  //   images: [
  //     "/images/empty-room.png",
  //     "/images/luxury-room.png",
  //     "/images/empty-room.png",
  //     "/images/luxury-room.png",
  //   ],
  //   materials: [
  //     "Polished Bronze",
  //     "Charcoal Plaster",
  //     "Soft Wool",
  //     "Calacatta Marble",
  //     "Smoke Glass",
  //   ],
  //   beforeImage: "/images/empty-room.png",
  //   afterImage: "/images/luxury-room.png",
  // },
  // {
  //   slug: "sable-house",
  //   title: "Sable House",
  //   category: "Family Residence",
  //   short: "A serene family home with gracious entertaining spaces and refined finishes.",
  //   cover: "/images/luxury-room.png",
  //   subtitle:
  //     "A family residence designed to feel generous yet grounded, with layered textures and intentional living spaces.",
  //   location: "Los Angeles, California",
  //   year: "2024",
  //   area: "3,600 sq ft",
  //   budget: "$3.1M",
  //   duration: "20 months",
  //   completed: "2024",
  //   storyTitle: "A calm family home with generous proportions",
  //   content:
  //     "Sable House brings warmth and ease to a large family residence. The layout is layered with quiet luxury details, cozy gathering areas, and considered storage that feels effortlessly tailored.",
  //   images: [
  //     "/images/luxury-room.png",
  //     "/images/luxury-room.png",
  //     "/images/empty-room.png",
  //     "/images/luxury-room.png",
  //   ],
  //   materials: [
  //     "Soft Oak",
  //     "Cream Stucco",
  //     "Pewter Metal",
  //     "Organic Wool",
  //     "Textured Stone",
  //   ],
  //   beforeImage: "/images/empty-room.png",
  //   afterImage: "/images/luxury-room.png",
  // },
];

export function getProjectBySlug(slug: string) {
    console.log("Looking for project with slug:", slug);
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(currentSlug: string) {
  const index = projects.findIndex((project) => project.slug === currentSlug);
  if (index === -1) {
    return projects[0];
  }
  return projects[(index + 1) % projects.length];
}

export function getAllProjects() {
  return projects;
}
