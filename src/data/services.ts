import { siteCopy } from "@/config/copy";

export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  highlighted?: boolean;
  detailsTitle: string;
  detailsLead: string;
  detailsBody: readonly [string, string];
};

export const services: Service[] = [
  {
    slug: "project-plan",
    title: "Project Plan",
    shortDescription:
      "We build a clear plan for your project, from first ideas to budget, timeline, and key milestones.",
    detailsTitle:
      "We guide every project from first sketch to a clear, actionable plan.",
    detailsLead:
      "A strong project plan saves time, clarifies budget, and keeps every decision aligned with your vision from day one.",
    detailsBody: [
      "We map scope, phases, and priorities so you always know what happens next — from concept boards to contractor handoff. Timelines stay realistic, and surprises stay rare.",
      "You receive a structured roadmap with milestones, material lists, and budget checkpoints. That clarity helps teams move faster and keeps the design intent intact.",
    ],
  },
  {
    slug: "interior-work",
    title: "Interior Work",
    shortDescription:
      "We design rooms that balance comfort and style, shaped around how you live and use each space.",
    detailsTitle:
      "We design interiors that balance comfort, function, and lasting style.",
    detailsLead:
      "Great interior work starts with how you live — we translate habits and taste into rooms that feel truly yours.",
    detailsBody: [
      "We study circulation, storage, and light before choosing finishes. Each zone gets a purpose, so open areas feel calm and private corners feel sheltered.",
      "Furniture scale, palette, and texture are chosen to work together year after year. The result is a home that looks considered without feeling staged.",
    ],
  },
  {
    slug: "retail-design",
    title: "Retail Design",
    shortDescription:
      "We craft store environments that attract shoppers, highlight products, and reflect your brand.",
    detailsTitle:
      "We create retail spaces that draw people in and showcase products.",
    detailsLead:
      "Retail design is more than display — it is a brand story told through flow, lighting, and tactile material choices.",
    detailsBody: [
      "We plan customer paths, focal walls, and fixture heights so products read clearly at a glance. Signage, lighting layers, and rest zones support longer visits.",
      "Materials and colors reinforce brand identity while staying practical for daily traffic. Every detail supports sales without overwhelming the merchandise.",
    ],
  },
  {
    slug: "art-work",
    title: "2d/3d Art Work",
    shortDescription:
      "We create accurate floor plans and renders so you can preview the result before work begins.",
    detailsTitle:
      "We visualize spaces early with accurate plans and vivid 3D renders.",
    detailsLead:
      "Detailed drawings and renders help you see proportions, light, and materials long before construction begins.",
    detailsBody: [
      "We produce scaled floor plans, elevations, and photorealistic views so stakeholders share the same picture. Revisions stay fast while proportions stay precise.",
      "3D previews reveal how finishes and furniture interact in real light. That reduces guesswork on site and speeds up approvals with clients and contractors.",
    ],
  },
  {
    slug: "interior-work-featured",
    title: "Interior Work",
    shortDescription:
      "We reshape interiors with layouts, finishes, and light that make everyday living feel effortless.",
    highlighted: true,
    detailsTitle:
      "We refine layouts, finishes, and light for effortless everyday living.",
    detailsLead:
      "From open-plan flow to layered lighting, we reshape rooms so daily routines feel natural and calm.",
    detailsBody: [
      "We reconfigure walls, storage, and sightlines to suit how you actually move through the day. Finishes are selected for durability as well as character.",
      "Accent lighting, soft textiles, and custom joinery tie the space together. You get interiors that work hard quietly and still feel warm when you unwind.",
    ],
  },
  {
    slug: "decoration-work",
    title: "Decoration Work",
    shortDescription:
      "We curate furniture, fabrics, and decor that give every room a cohesive, polished character.",
    detailsTitle:
      "We curate furniture and decor for a cohesive, polished home.",
    detailsLead:
      "The right textures, colors, and objects turn separate rooms into one coherent, welcoming interior story.",
    detailsBody: [
      "We source furniture, art, and accessories that match your scale and palette. Each piece earns its place — nothing feels random or borrowed from a catalog.",
      "Layering rugs, curtains, and tabletop objects adds depth without clutter. The final styling connects rooms so the whole home feels intentional end to end.",
    ],
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((service) => service.slug);
}

const interiorUsePoints = [
  "We provide high quality design services.",
  "Project on time and Latest Design.",
  "Scientific Skills For getting a better result.",
  "Renovations Benefit of Service",
  "We are confident about our projects.",
] as const;

const makeAnArtPoints = [
  "Proportion and rhythm in layout.",
  "Materials add depth without visual noise.",
  "Custom details define memorable rooms.",
  "Lighting shifts mood from day to night.",
  "Finishes that age well over time.",
] as const;

export const serviceSingleContent = {
  videoUrl: "https://www.youtube.com/watch?v=LXb3EKWsInQ",
  videoAriaLabel: "Watch service video on YouTube",
  pointsColumns: [
    { title: siteCopy.servicePoints.interiorTitle, items: interiorUsePoints },
    { title: siteCopy.servicePoints.designTitle, items: makeAnArtPoints },
  ] as const,
  resultTitle: siteCopy.serviceResult.title,
  resultDescription: siteCopy.serviceResult.description,
};
