import { ContactForm } from "@/sections/ContactForm/ContactForm";
import { PageBanner } from "@/sections/PageBanner/PageBanner";
import { Quote } from "@/sections/Quote/Quote";
import { SplitSection } from "@/sections/SplitSection/SplitSection";
import { Team } from "@/sections/Team/Team";
import { siteCopy } from "@/config/copy";

export function AboutPage() {
  return (
    <main>
      <PageBanner
        title="About Us"
        imageSrc="/images/about/banner.jpg"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
      />
      <Quote />
      <SplitSection
        title="What We Do"
        description={siteCopy.about.whatWeDo}
        buttonLabel="Our Concept"
        buttonHref="/services/project-plan"
        imageSrc="/images/about/what-we-do.jpg"
        imageAlt="Interior design concept"
      />
      <SplitSection
        title="The End Result"
        description={siteCopy.about.endResult}
        buttonLabel="Our Portfolio"
        buttonHref="/projects"
        imageSrc="/images/about/end-result.jpg"
        imageAlt="Finished interior project"
        reverse
      />
      <Team />
      <ContactForm />
    </main>
  );
}
