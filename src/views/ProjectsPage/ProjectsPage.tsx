import { PageBanner } from "@/sections/PageBanner/PageBanner";
import { ProjectsGallery } from "@/sections/ProjectsGallery/ProjectsGallery";

export function ProjectsPage() {
  return (
    <main>
      <PageBanner
        title="Our Projects"
        imageSrc="/images/projects/banner.jpg"
        variant="services"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Projects" },
        ]}
      />
      <ProjectsGallery />
    </main>
  );
}
