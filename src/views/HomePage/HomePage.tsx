import { ArticlesNews } from "@/sections/ArticlesNews/ArticlesNews";
import { ContactCta } from "@/sections/ContactCta/ContactCta";
import { Hero } from "@/sections/Hero/Hero";
import { OurProjects } from "@/sections/OurProjects/OurProjects";
import { Partners } from "@/sections/Partners/Partners";
import { StatCircle } from "@/sections/StatCircle/StatCircle";
import { StatsCounter } from "@/sections/StatsCounter/StatsCounter";
import { Testimonials } from "@/sections/Testimonials/Testimonials";
import { WorkStages } from "@/sections/WorkStages/WorkStages";

export function HomePage() {
  return (
    <main>
      <Hero />
      <WorkStages />
      <StatCircle />
      <Testimonials />
      <Partners />
      <OurProjects />
      <StatsCounter />
      <ArticlesNews />
      <ContactCta />
    </main>
  );
}
