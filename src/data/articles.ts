export type ArticleCardVariant = "white" | "surface";

export type ArticleTagVariant = "dark" | "surface";

export type ArticleTag = {
  label: string;
  variant: ArticleTagVariant;
};

export type Article = {
  slug: string;
  title: string;
  titleLines: readonly string[];
  date: string;
  dateTime: string;
  tag: string;
  cardVariant: ArticleCardVariant;
  buttonVariant: ArticleCardVariant;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  inlineImageSrc: string;
  inlineImageWidth: number;
  inlineImageHeight: number;
  breadcrumbs: string;
  intro: readonly [string, string];
  quote: readonly [string, string];
  subheading: string;
  sectionLead: string;
  points: readonly [string, string, string];
  closing: string;
  footerTags: readonly ArticleTag[];
};

export const articleBannerImage = "/images/articles/single/banner.png";

export const articleCategories: readonly ArticleTag[] = [
  { label: "Decoration", variant: "surface" },
  { label: "Door Windows", variant: "surface" },
  { label: "Home Land", variant: "surface" },
  { label: "Roof Installation", variant: "surface" },
];

export const articleTagCloud: readonly ArticleTag[] = [
  { label: "Kitchen", variant: "dark" },
  { label: "Bedroom", variant: "surface" },
  { label: "Building", variant: "surface" },
  { label: "Architecture", variant: "surface" },
  { label: "Kitchen Planning", variant: "surface" },
  { label: "Bedroom", variant: "surface" },
];

const articlesList: Article[] = [
  {
    slug: "building-construction-work",
    title: "Let's Get Solution For Building Construction Work",
    titleLines: ["Let's Get Solution for Building", "Construction Work"],
    date: "26 December, 2022",
    dateTime: "2022-12-26",
    tag: "Kitchen Design",
    cardVariant: "white",
    buttonVariant: "surface",
    imageSrc: "/images/articles/1.png",
    imageWidth: 1170,
    imageHeight: 780,
    inlineImageSrc: "/images/articles/2.png",
    inlineImageWidth: 1170,
    inlineImageHeight: 780,
    breadcrumbs: "Interior / Design / Home / Decore",
    intro: [
      "Planning a construction project starts with clear zones, realistic timelines, and materials that work together on site. We map each phase so contractors, suppliers, and clients share the same picture before walls go up.",
      "From structural reviews to finish schedules, we keep decisions documented and visible. That reduces surprises during build-out and helps teams stay aligned when conditions on site change.",
    ],
    quote: [
      "The details are not the details.",
      "They make the design.",
    ],
    subheading: "Design sprints are great",
    sectionLead:
      "Short, focused design sprints help teams test layouts, lighting, and material palettes before committing to full construction drawings.",
    points: [
      "Early sketches reveal circulation issues while changes are still inexpensive to make on paper.",
      "Material boards and mock-ups confirm how surfaces read under real daylight in the space.",
      "A shared sprint calendar keeps architects, builders, and clients reviewing the same milestones.",
    ],
    closing:
      "When sprint outcomes feed directly into construction documents, handoff is smoother and the finished interior stays closer to the approved vision.",
    footerTags: [
      { label: "Kitchen", variant: "dark" },
      { label: "Bedroom", variant: "surface" },
    ],
  },
  {
    slug: "low-cost-interior-ideas",
    title: "Low Cost Latest Invented Interior Designing Ideas.",
    titleLines: ["Low Cost Latest Invented", "Interior Designing Ideas."],
    date: "22 December, 2022",
    dateTime: "2022-12-22",
    tag: "Living Design",
    cardVariant: "surface",
    buttonVariant: "white",
    imageSrc: "/images/articles/2.png",
    imageWidth: 1170,
    imageHeight: 780,
    inlineImageSrc: "/images/articles/3.png",
    inlineImageWidth: 1170,
    inlineImageHeight: 780,
    breadcrumbs: "Interior / Living / Home / Style",
    intro: [
      "Smart interiors do not always need a large budget — they need priorities. We focus spending on pieces that define the room: lighting, key furniture, and one strong material gesture.",
      "Repurposing existing joinery, refinishing floors, and swapping hardware often delivers more impact than replacing everything at once.",
    ],
    quote: [
      "Good design is as little design as possible.",
      "But never less than you need to live well.",
    ],
    subheading: "Refresh without rebuilding",
    sectionLead:
      "Layered updates — paint, textiles, and curated accessories — can transform a tired room while major work waits for a later phase.",
    points: [
      "A single feature wall or ceiling detail adds character without repainting the entire apartment.",
      "Open shelving and better storage reduce visual clutter at a fraction of custom cabinetry cost.",
      "Second-hand finds mixed with new staples create personality that reads intentional, not improvised.",
    ],
    closing:
      "Documenting each low-cost change helps you build a coherent palette over time, so the room feels designed even when the budget grows gradually.",
    footerTags: [
      { label: "Living", variant: "dark" },
      { label: "Decor", variant: "surface" },
    ],
  },
  {
    slug: "office-business-interior",
    title: "Best For Any Office & Business Interior Solution",
    titleLines: ["Best For Any Office &", "Business Interior Solution"],
    date: "25 December, 2022",
    dateTime: "2022-12-25",
    tag: "Interior Design",
    cardVariant: "white",
    buttonVariant: "surface",
    imageSrc: "/images/articles/3.png",
    imageWidth: 1170,
    imageHeight: 780,
    inlineImageSrc: "/images/articles/1.png",
    inlineImageWidth: 1170,
    inlineImageHeight: 780,
    breadcrumbs: "Office / Business / Interior / Plan",
    intro: [
      "Workplace interiors must support focus, collaboration, and brand presence at once. We plan reception, meeting, and desk zones so traffic flows naturally through the day.",
      "Acoustics, lighting levels, and durable finishes are specified for daily use — not just photography — so the space performs after move-in.",
    ],
    quote: [
      "A workplace should explain your company",
      "before anyone reads a single slide.",
    ],
    subheading: "Spaces that work every day",
    sectionLead:
      "Flexible furniture, clear wayfinding, and quiet pockets for calls help hybrid teams share one floor without constant friction.",
    points: [
      "Meeting rooms sized to actual headcount avoid empty boardrooms and cramped huddle corners.",
      "Biophilic touches and daylight access improve comfort during long office hours.",
      "Brand colors applied in reception and signage create continuity for clients and staff alike.",
    ],
    closing:
      "Phased fit-out plans let businesses open essential zones first and expand as teams grow, keeping capex predictable.",
    footerTags: [
      { label: "Office", variant: "dark" },
      { label: "Business", variant: "surface" },
    ],
  },
];

export const articles: Article[] = articlesList;

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function getAllArticleSlugs(): string[] {
  return articles.map((article) => article.slug);
}
