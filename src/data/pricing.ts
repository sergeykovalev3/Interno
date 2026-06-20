export type PricingPlan = {
  id: string;
  title: string;
  price: number;
  features: readonly string[];
  highlighted?: boolean;
  badge?: string;
};

export const pricingPlans: PricingPlan[] = [
  {
    id: "design-advices",
    title: "Design advices",
    price: 29,
    features: [
      "General living space advices",
      "Rennovation advices",
      "Interior design advices",
      "Furniture reorganization",
      "Up to 5 hours meetings",
    ],
  },
  {
    id: "complete-interior",
    title: "Complete interior",
    price: 39,
    highlighted: true,
    badge: "Most Popular Plans",
    features: [
      "Complete home redesign",
      "Interior and exterior works",
      "Modular interior planning",
      "Kitchen design",
      "Garages organization",
    ],
  },
  {
    id: "furniture-design",
    title: "Furniture design",
    price: 59,
    features: [
      "Furniture for living room",
      "Furniture refurbishment",
      "Sofas and amchairs",
      "Tables and chairs",
      "Kitchens",
    ],
  },
];
