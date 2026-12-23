
import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";

import { HeroSection } from "@/components/home/hero-section";
import { CategoriesSection } from "@/components/sections/categories-section";
import { DevelopersSection } from "@/components/sections/developers-section";
import { ProjectsSection } from "@/components/sections/projects-section";

import { developers } from "@/data/developers";
import { projects } from "@/data/projects";

import { UnitsSection } from "@/components/sections/units-section";
import { nearbyUnits } from "@/features/units/data/nearby-units";

import { PromotionsSection } from "@/components/sections/promotions-section";
import { promotions } from "@/data/promotions";

export default async function HomePage({ params }) {
  const { lang } = await params;

  if (!isLocale(lang)) notFound();

  return (
    <>
      {/* Hero */}
      <HeroSection locale={lang} />

      {/* Discovery content */}
      <section className="max-w-[1400px] mx-auto px-5 py-14 lg:py-20">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[340px_minmax(0,1fr)] xl:gap-10">

          {/* Sidebar */}
          <aside className="min-w-0 lg:sticky lg:top-[84px]">
            <CategoriesSection locale={lang} />

            <PromotionsSection
              locale={lang}
              promotions={promotions}
            />
          </aside>

          {/* Main content */}
          <div className="flex min-w-0 flex-col gap-12">
            <DevelopersSection
              locale={lang}
              developers={developers}
              layout="carousel"
            />

            <ProjectsSection
              locale={lang}
              projects={projects}
              layout="carousel"
              visibleItems={3}
            />



            {/* Nearby Units */}
            <UnitsSection
              locale={lang}
              units={nearbyUnits}
              filter="all"
              title={lang === "ar" ? "الوحدات القريبة" : "Nearby Units"}
              visibleItems={3.25}
            />

            {/* Available for Exchange */}
            <UnitsSection
              locale={lang}
              units={nearbyUnits}
              filter="exchange"
              visibleItems={3.25}
            />

          </div>

        </div>
      </section>
    </>
  );
}
