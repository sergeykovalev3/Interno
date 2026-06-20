import type { Service } from "@/data/services";
import { serviceSingleContent } from "@/data/services";
import { PageBanner } from "@/sections/PageBanner/PageBanner";
import { Partners } from "@/sections/Partners/Partners";
import { ServiceDetails } from "@/sections/ServiceDetails/ServiceDetails";
import { ServicePoints } from "@/sections/ServicePoints/ServicePoints";
import { ServiceVideo } from "@/sections/ServiceVideo/ServiceVideo";
import { SplitSection } from "@/sections/SplitSection/SplitSection";
import { StatsCounter } from "@/sections/StatsCounter/StatsCounter";

type ServiceSinglePageProps = {
  service: Service;
};

export function ServiceSinglePage({ service }: ServiceSinglePageProps) {
  const content = serviceSingleContent;

  return (
    <main>
      <PageBanner
        title={service.title}
        imageSrc="/images/services/single/banner.jpg"
        variant="services"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: service.title },
        ]}
      />
      <ServiceDetails
        title={service.detailsTitle}
        lead={service.detailsLead}
        body={service.detailsBody}
      />
      <Partners />
      <ServiceVideo
        imageSrc="/images/services/single/preview.png"
        imageAlt={`${service.title} video preview`}
        videoUrl={content.videoUrl}
        ariaLabel={content.videoAriaLabel}
      />
      <ServicePoints columns={content.pointsColumns} />
      <SplitSection
        title={content.resultTitle}
        description={content.resultDescription}
        buttonLabel="Our Portfolio"
        buttonHref="/projects"
        imageSrc="/images/services/single/result.png"
        imageAlt={`${service.title} result`}
        imageWidth={600}
        imageHeight={377}
        reverse
      />
      <StatsCounter />
    </main>
  );
}
