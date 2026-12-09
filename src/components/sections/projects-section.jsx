
import { ProjectCard } from "@/components/cards/project-card";
import { Carousel } from "@/components/ui/carousel";
import { SectionHeading } from "@/components/ui/section-heading";

export function ProjectsSection({
  locale = "ar",
  projects = [],
  title,
  layout = "carousel",
  showViewAll = true,
  viewAllHref,
  visibleItems = 3,
  className = "",
}) {
  const isArabic = locale === "ar";

  const sectionTitle =
    title ?? (isArabic ? "المشاريع المتاحة" : "Available Projects");

  if (!projects.length) return null;

  return (
    <section
      aria-label={sectionTitle}
      className={`min-w-0 ${className}`}
    >
      {/* Section heading */}
      <SectionHeading
        locale={locale}
        title={sectionTitle}
        href={
          showViewAll
            ? viewAllHref ?? `/${locale}/projects`
            : undefined
        }
        showAction={showViewAll}
      />

      {/* Carousel layout */}
      {layout === "carousel" ? (
        <Carousel
          locale={locale}
          mobileItems={1.15}
          tabletItems={2}
          desktopItems={visibleItems}
          gap={16}
          showArrows={projects.length > visibleItems}
          ariaLabel={sectionTitle}
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              locale={locale}
            />
          ))}
        </Carousel>
      ) : (
        /* Grid layout */
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              locale={locale}
            />
          ))}
        </div>
      )}
    </section>
  );
}
