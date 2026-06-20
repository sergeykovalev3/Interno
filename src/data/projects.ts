export type ProjectCategoryId =
  | "bathroom"
  | "bed-room"
  | "kitchen"
  | "living-area";

export type ProjectDetails = {
  client: string;
  categoryLabel: string;
  tags: string;
  date: string;
  link: string;
  headline: string;
  body: readonly [string, string];
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  tag: string;
  category: ProjectCategoryId;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  details: ProjectDetails;
};

export const projectSingleSharedImage = {
  src: "/images/projects/single/detail.png",
  width: 1201,
  height: 799,
} as const;

export const projectSingleVideoUrl =
  "https://www.youtube.com/watch?v=LXb3EKWsInQ";

export const projectCategories: {
  id: ProjectCategoryId;
  label: string;
}[] = [
  { id: "bathroom", label: "Bathroom" },
  { id: "bed-room", label: "Bed Room" },
  { id: "kitchen", label: "Kitchen" },
  { id: "living-area", label: "Living Area" },
];

const categoryLabelById: Record<ProjectCategoryId, string> = {
  bathroom: "Bathroom",
  "bed-room": "Bed Room",
  kitchen: "Kitchen",
  "living-area": "Living Area",
};

const projectImages = {
  "01": {
    src: "/images/projects/01.png",
    width: 1974,
    height: 2961,
  },
  "02": {
    src: "/images/projects/02.png",
    width: 1661,
    height: 909,
  },
  "03": {
    src: "/images/projects/03.png",
    width: 1974,
    height: 2961,
  },
  "04": {
    src: "/images/projects/04.png",
    width: 1974,
    height: 2961,
  },
  "05": {
    src: "/images/projects/05.png",
    width: 1974,
    height: 2961,
  },
  "06": {
    src: "/images/projects/06.png",
    width: 1965,
    height: 2453,
  },
  "07": {
    src: "/images/projects/07.png",
    width: 1170,
    height: 780,
  },
  "08": {
    src: "/images/projects/08.png",
    width: 1170,
    height: 780,
  },
} as const;

type ProjectImageKey = keyof typeof projectImages;

type ProjectSeed = {
  id: string;
  slug: string;
  title: string;
  tag: string;
  category: ProjectCategoryId;
  image: ProjectImageKey;
  details: Omit<ProjectDetails, "categoryLabel">;
};

const projectSeeds: ProjectSeed[] = [
  {
    id: "01",
    slug: "stone-spa-bathroom",
    title: "Stone Spa Bathroom",
    tag: "Decor / Architecture",
    category: "bathroom",
    image: "01",
    details: {
      client: "Helena & Mark Reed",
      tags: "Decor / Art / Interior",
      date: "March 2024",
      link: "stone-spa.studio",
      headline: "Stone Spa Bathroom Suite",
      body: [
        "Natural stone, soft indirect light, and a freestanding tub define this spa-like retreat. We layered warm grey travertine with brushed brass fixtures so the room feels calm without losing depth or texture.",
        "Custom niches, hidden storage, and a walk-in shower with frameless glass keep surfaces clean. The palette stays quiet while every detail — from towel warmers to mirror lighting — supports a slow morning routine.",
      ],
    },
  },
  {
    id: "02",
    slug: "bright-guest-bathroom",
    title: "Bright Guest Bathroom",
    tag: "Decor / Architecture",
    category: "bathroom",
    image: "02",
    details: {
      client: "Northline Apartments",
      tags: "Decor / Light / Interior",
      date: "January 2024",
      link: "northline.guest",
      headline: "Bright Guest Bathroom Refresh",
      body: [
        "This compact guest bath relies on daylight, white tile, and a single accent wall to feel generous. We chose large-format porcelain to reduce grout lines and keep the space visually open for short visits.",
        "A floating vanity and mirrored cabinet add storage without bulk. Soft sconces flank the mirror so guests get even, flattering light — practical for a rental unit that needs to impress at first glance.",
      ],
    },
  },
  {
    id: "03",
    slug: "marble-wellness-bath",
    title: "Marble Wellness Bath",
    tag: "Decor / Architecture",
    category: "bathroom",
    image: "06",
    details: {
      client: "Aurelia Wellness Co.",
      tags: "Decor / Wellness / Interior",
      date: "November 2023",
      link: "aurelia-wellness.com",
      headline: "Marble Wellness Bath Retreat",
      body: [
        "Veined marble, matte black hardware, and a deep soaking tub turn this ensuite into a private wellness room. We aligned sightlines toward a planted window so the bath feels connected to the garden outside.",
        "Heated floors, a rain shower, and discreet ventilation keep comfort high and clutter low. Every surface was chosen to age gracefully — stone that patinas, brass that warms, and linen tones that stay serene.",
      ],
    },
  },
  {
    id: "04",
    slug: "compact-urban-bathroom",
    title: "Compact Urban Bathroom",
    tag: "Decor / Architecture",
    category: "bathroom",
    image: "07",
    details: {
      client: "Urban Loft 14",
      tags: "Decor / Urban / Interior",
      date: "August 2023",
      link: "urbanloft14.design",
      headline: "Compact Urban Bathroom Design",
      body: [
        "In a tight city footprint we stacked functions vertically: wall-hung wc, slim vanity, and a corner shower with clear glass. Light grey micro-cement unifies walls and floor so the room reads as one continuous surface.",
        "Recessed shelving and a backlit mirror add utility without breaking the minimal line. The result is a bathroom that feels intentional — small in size but complete in comfort for daily use.",
      ],
    },
  },
  {
    id: "05",
    slug: "classic-minimal-bedroom",
    title: "Classic Minimal Bedroom",
    tag: "Decor / Architecture",
    category: "bed-room",
    image: "03",
    details: {
      client: "Claire Morrison",
      tags: "Decor / Minimal / Interior",
      date: "February 2024",
      link: "morrison-home.studio",
      headline: "Classic Minimal Bedroom Suite",
      body: [
        "Low platform bed, linen upholstery, and pale oak flooring set a restrained base for this primary bedroom. We kept the palette to three tones so art and morning light become the main focal points.",
        "Built-in wardrobes hide storage behind flush panels, preserving clean walls. Bedside lighting is dimmable and warm, supporting reading without glare — a room designed to feel settled from the first night.",
      ],
    },
  },
  {
    id: "06",
    slug: "warm-modern-bedroom",
    title: "Warm Modern Bedroom",
    tag: "Decor / Architecture",
    category: "bed-room",
    image: "04",
    details: {
      client: "James & Priya Shah",
      tags: "Decor / Modern / Interior",
      date: "December 2023",
      link: "shah-residence.com",
      headline: "Warm Modern Bedroom Interior",
      body: [
        "Walnut joinery, textured wallpaper, and layered textiles bring warmth to a modern bedroom layout. We centered the bed on a feature wall and flanked it with matching pendants for symmetrical calm.",
        "Sheer curtains filter daylight while blackout layers ensure restful sleep. A reading nook by the window uses a compact armchair and floor lamp — a quiet corner that completes the room’s daily rhythm.",
      ],
    },
  },
  {
    id: "07",
    slug: "neutral-rest-bedroom",
    title: "Neutral Rest Bedroom",
    tag: "Decor / Architecture",
    category: "bed-room",
    image: "01",
    details: {
      client: "Restwell Hospitality",
      tags: "Decor / Neutral / Interior",
      date: "October 2023",
      link: "restwell-suites.com",
      headline: "Neutral Rest Bedroom Concept",
      body: [
        "Soft beige walls, boucle accents, and muted artwork create a hotel-grade bedroom that still feels residential. We prioritized acoustic comfort with layered rugs and upholstered headboard panels.",
        "Circulation stays open around the bed, with luggage space integrated into the wardrobe plan. Lighting scenes shift from bright morning to low evening — one room that adapts to guest routines with ease.",
      ],
    },
  },
  {
    id: "08",
    slug: "timber-frame-bedroom",
    title: "Timber Frame Bedroom",
    tag: "Decor / Architecture",
    category: "bed-room",
    image: "05",
    details: {
      client: "Lakehouse Collective",
      tags: "Decor / Timber / Interior",
      date: "June 2023",
      link: "lakehouse-collective.com",
      headline: "Timber Frame Bedroom Retreat",
      body: [
        "Exposed timber beams and white-washed walls anchor this countryside bedroom in its architecture. We chose natural fiber bedding and stone side tables to echo the landscape beyond the windows.",
        "A window seat with storage beneath offers a place to read while framing the view. Heating and ventilation were upgraded discreetly so modern comfort sits quietly inside a rustic shell.",
      ],
    },
  },
  {
    id: "09",
    slug: "open-kitchen-dining",
    title: "Open Kitchen & Dining",
    tag: "Decor / Architecture",
    category: "kitchen",
    image: "05",
    details: {
      client: "The Ellison Family",
      tags: "Decor / Kitchen / Interior",
      date: "April 2024",
      link: "ellison-openhome.com",
      headline: "Open Kitchen & Dining Space",
      body: [
        "An island with waterfall edge links cooking and dining in one flowing zone. We specified durable worktops, integrated appliances, and pendant clusters to define the table without closing the room off.",
        "Pantry storage sits behind full-height doors so daily clutter stays hidden. The palette mixes warm wood bases with light upper cabinets — bright enough for prep, grounded enough for long family meals.",
      ],
    },
  },
  {
    id: "10",
    slug: "light-scandi-kitchen",
    title: "Light Scandi Kitchen",
    tag: "Decor / Architecture",
    category: "kitchen",
    image: "06",
    details: {
      client: "Nordic Row Townhomes",
      tags: "Decor / Scandi / Interior",
      date: "January 2024",
      link: "nordicrow.kitchen",
      headline: "Light Scandi Kitchen Layout",
      body: [
        "Matte white fronts, pale oak details, and open shelving give this kitchen a Scandinavian clarity. We aligned the sink and cooktop on one run to maximize counter space and daylight from the garden door.",
        "Hardware-free cabinets and a slim extractor keep lines crisp. Functional zones — prep, cook, clean — are marked by subtle material shifts so the layout reads instantly even in a compact footprint.",
      ],
    },
  },
  {
    id: "11",
    slug: "warm-oak-kitchen",
    title: "Warm Oak Kitchen",
    tag: "Decor / Architecture",
    category: "kitchen",
    image: "04",
    details: {
      client: "Brooks & Lane Studio",
      tags: "Decor / Oak / Interior",
      date: "September 2023",
      link: "brookslane.studio",
      headline: "Warm Oak Kitchen Renovation",
      body: [
        "Solid oak fronts and a honed stone island bring weight and warmth to a formerly flat galley kitchen. We opened one wall to the living area while keeping extraction and storage fully resolved.",
        "Under-cabinet lighting and deep drawers improve everyday use without visual noise. Brass taps and handles add a soft metallic note — durable choices that will patina beautifully over years of cooking.",
      ],
    },
  },
  {
    id: "12",
    slug: "pantry-work-kitchen",
    title: "Pantry Work Kitchen",
    tag: "Decor / Architecture",
    category: "kitchen",
    image: "02",
    details: {
      client: "Field & Form Bakery",
      tags: "Decor / Pantry / Interior",
      date: "July 2023",
      link: "fieldform.pantry",
      headline: "Pantry Work Kitchen Studio",
      body: [
        "This working kitchen balances professional prep with a welcoming face for clients. We designed a hidden pantry wall, tall refrigeration, and a durable central bench that handles daily production loads.",
        "Surfaces are easy to maintain; open hooks and labeled bins keep tools reachable. Front-of-house shelving displays product while the back zone stays efficient — form and function sharing one coherent plan.",
      ],
    },
  },
  {
    id: "13",
    slug: "calm-living-room",
    title: "Calm Living Room",
    tag: "Decor / Architecture",
    category: "living-area",
    image: "07",
    details: {
      client: "Serene Heights Residences",
      tags: "Decor / Living / Interior",
      date: "May 2024",
      link: "sereneheights.living",
      headline: "Calm Living Room Interior",
      body: [
        "Low seating, rounded forms, and a restrained neutral palette make this living room feel immediately restful. We arranged the sofa to face both fireplace and view, with side tables within easy reach.",
        "Layered rugs and sheer curtains soften acoustics and light. Art placement follows eye-level sightlines from the main entry — the room composes itself as you walk in, without a single dominant focal clash.",
      ],
    },
  },
  {
    id: "14",
    slug: "soft-lounge-corner",
    title: "Soft Lounge Corner",
    tag: "Decor / Architecture",
    category: "living-area",
    image: "08",
    details: {
      client: "Atelier Mornings",
      tags: "Decor / Lounge / Interior",
      date: "March 2023",
      link: "ateliermornings.com",
      headline: "Soft Lounge Corner Nook",
      body: [
        "A compact lounge corner uses a curved sofa, floor lamp, and slim media unit to claim space without dominating the open plan. Textures — velvet, wool, brushed metal — add depth within a tight palette.",
        "Wall-mounted shelving keeps books and objects at a personal scale. The layout invites conversation and solo reading alike, proving that even a few square metres can carry a full living experience.",
      ],
    },
  },
  {
    id: "15",
    slug: "wide-open-living",
    title: "Wide Open Living",
    tag: "Decor / Architecture",
    category: "living-area",
    image: "02",
    details: {
      client: "Horizon Pavilion",
      tags: "Decor / Open Plan / Interior",
      date: "November 2023",
      link: "horizon-pavilion.com",
      headline: "Wide Open Living Area Design",
      body: [
        "Double-height glazing and a long sightline through the plan define this open living space. We grouped seating in two zones — conversation and media — so the volume feels human despite its scale.",
        "A central fireplace anchors the room in colder months; ceiling recesses carry lighting and HVAC discreetly. Materials shift from stone underfoot to soft upholstery at seating height, guiding movement naturally.",
      ],
    },
  },
  {
    id: "16",
    slug: "classic-salon-space",
    title: "Classic Salon Space",
    tag: "Decor / Architecture",
    category: "living-area",
    image: "03",
    details: {
      client: "Maison Laurent",
      tags: "Decor / Classic / Interior",
      date: "February 2023",
      link: "maison-laurent.paris",
      headline: "Classic Salon Space Revival",
      body: [
        "Original mouldings, parquet flooring, and a symmetrical furniture plan restore the character of this salon. We introduced contemporary lighting and edited upholstery so the room feels current, not museum-like.",
        "Mirrors amplify daylight from tall windows; a pair of armchairs balances the main sofa across the hearth. The scheme respects heritage details while meeting how the family actually gathers today.",
      ],
    },
  },
];

export const projects: Project[] = projectSeeds.map((seed) => {
  const image = projectImages[seed.image];

  return {
    id: seed.id,
    slug: seed.slug,
    title: seed.title,
    tag: seed.tag,
    category: seed.category,
    imageSrc: image.src,
    imageWidth: image.width,
    imageHeight: image.height,
    details: {
      ...seed.details,
      categoryLabel: categoryLabelById[seed.category],
    },
  };
});

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getAllProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}
