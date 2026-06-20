import { ContactCta } from "@/sections/ContactCta/ContactCta";
import { HowWeWork } from "@/sections/HowWeWork/HowWeWork";
import { PageBanner } from "@/sections/PageBanner/PageBanner";
import { ServicesGrid } from "@/sections/ServicesGrid/ServicesGrid";

export function ServicesPage() {
  return (
    <main>
      <PageBanner
        title="Services"
        imageSrc="/images/services/banner.jpg"
        variant="services"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services" },
        ]}
      />
      <ServicesGrid />
      <HowWeWork />
      <ContactCta />
    </main>
  );
}
