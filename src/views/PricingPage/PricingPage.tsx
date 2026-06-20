import { PageBanner } from "@/sections/PageBanner/PageBanner";
import { PricingPlans } from "@/sections/PricingPlans/PricingPlans";

export function PricingPage() {
  return (
    <main>
      <PageBanner
        title="Pricing & Plan"
        imageSrc="/images/pricing/banner.jpg"
        variant="services"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Pricing" },
        ]}
      />
      <PricingPlans />
    </main>
  );
}
