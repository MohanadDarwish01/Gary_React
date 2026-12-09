
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { isLocale } from "@/i18n/config";

// Page components
import { OfferingsHero } from "@/components/offerings/offerings-hero";
import { OfferingsFilters } from "@/components/offerings/offerings-filters";
import { OfferingsResults } from "@/components/offerings/offerings-results";

// Global UI
import { SearchBar } from "@/components/ui/search-bar";

// Data and filtering
import { offerings } from "@/data/offerings";
import { filterOfferings } from "@/lib/offerings";

// SEO metadata
export async function generateMetadata({ params }) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    return {};
  }

  return {
    title:
      lang === "ar"
        ? "الطروحات العقارية"
        : "Real Estate Offerings",

    description:
      lang === "ar"
        ? "اكتشف أحدث الطروحات العقارية والمشروعات الاستثمارية على منصة جاري."
        : "Explore the latest real estate offerings and investment opportunities on JARY.",
  };
}

// Normalize URL search parameters
function normalizeSearchParams(params = {}) {
  return Object.fromEntries(
    Object.entries(params).map(([key, value]) => [
      key,
      Array.isArray(value)
        ? value[0] ?? ""
        : value ?? "",
    ])
  );
}

// Page
export default async function OfferingsPage({
  params,
  searchParams,
}) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  const rawSearchParams = await searchParams;
  const filters = normalizeSearchParams(rawSearchParams);

  const isArabic = lang === "ar";

  // First apply search and sidebar filters
  const filteredByControls = filterOfferings(offerings, {
    ...filters,
    type: "",
  });

  // Active offering category
  const activeType = ["investment", "units"].includes(
    filters.type
  )
    ? filters.type
    : "all";

  // Apply selected tab
  const filteredOfferings =
    activeType === "all"
      ? filteredByControls
      : filteredByControls.filter(
          (offering) => offering.type === activeType
        );

  // Counts for tabs
  const counts = {
    all: filteredByControls.length,

    investment: filteredByControls.filter(
      (offering) => offering.type === "investment"
    ).length,

    units: filteredByControls.filter(
      (offering) => offering.type === "units"
    ).length,
  };

  return (
    <div className="min-h-screen pt-[80px] lg:pt-[90px]">

      {/* ================= HERO ================= */}
      <OfferingsHero locale={lang} />

      {/* ================= SEARCH BAR ================= */}
      <div className="relative z-20 mx-auto -mt-9 w-full max-w-[1440px] px-5 sm:-mt-10 sm:px-8 lg:px-10">
        <div className="mx-auto w-full max-w-[650px] lg:me-[8%]">
          <Suspense
            fallback={
              <div className="h-[76px] rounded-[24px] bg-white shadow-sm" />
            }
          >
            <SearchBar
              locale={lang}
              variant="floating"
              searchType="offerings"
            />
          </Suspense>
        </div>
      </div>

      {/* ================= OFFERINGS CONTENT ================= */}
      <section className="relative mx-auto w-full max-w-[1440px] px-5 pb-20 pt-12 sm:px-8 lg:px-10 lg:pb-28 lg:pt-16">

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[350px_minmax(0,1fr)] xl:gap-10">

          {/* ================= FILTER SIDEBAR ================= */}
          <aside className="min-w-0 self-start lg:sticky lg:top-[90px] lg:z-20">

            <div className="jary-scrollbar lg:max-h-[calc(100dvh-130px)] lg:overflow-y-auto lg:overscroll-contain lg:rounded-[24px]">

              <Suspense
                fallback={
                  <div className="h-[450px] animate-pulse rounded-3xl bg-gray-100" />
                }
              >
                <OfferingsFilters locale={lang} />
              </Suspense>

            </div>
          </aside>

          {/* ================= RESULTS ================= */}
          <div className="min-w-0">

            <OfferingsResults
              locale={lang}
              offerings={filteredOfferings}
              counts={counts}
              activeType={activeType}
              searchParams={filters}
            />

            {/* Step 5: Pagination will go here */}

          </div>
        </div>
      </section>
    </div>
  );
}
