
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { isLocale } from "@/i18n/config";

import { SearchBar } from "@/components/ui/search-bar";

import { getOfferings } from "@/features/offerings/api/offerings-service";
import { OfferingsHero } from "../../../features/offerings/components/listing/offerings-hero";
import { OfferingsFilters } from "../../../features/offerings/components/listing/offerings-filters";
import { OfferingsResults } from "../../../features/offerings/components/listing/offerings-results";

// SEO metadata
export async function generateMetadata({ params }) {
  const { lang } = await params;

  if (!isLocale(lang)) return {};

  return {
    title:
      lang === "ar"
        ? "الطروحات العقارية"
        : "Real Estate Offerings",

    description:
      lang === "ar"
        ? "اكتشف أحدث الطروحات العقارية والمشروعات الاستثمارية على منصة جاري."
        : "Explore the latest real estate offerings on JARY.",
  };
}

// Normalize URL filters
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

// Async results component
async function OfferingsResultsContent({
  locale,
  searchParams,
}) {
  const rawParams = await searchParams;

  const filters = normalizeSearchParams(rawParams);

  // Data source is managed by the Offerings Service.
  const result = await getOfferings({
    ...filters,
    perPage: 6,
  });

  return (
    <OfferingsResults
      locale={locale}
      offerings={result.data}
      counts={result.counts}
      activeType={result.activeType}
      pagination={result.pagination}
      searchParams={filters}
    />
  );
}

// Loading skeleton
function ResultsSkeleton() {
  return (
    <div className="min-w-0 animate-pulse">
      <div className="mb-7 h-11 rounded-xl bg-gray-100" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={index}
            className="h-[340px] rounded-[20px] bg-gray-100"
          />
        ))}
      </div>
    </div>
  );
}

// Main Offerings page
export default async function OfferingsPage({
  params,
  searchParams,
}) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  return (
    <div className="min-h-screen pt-[80px] lg:pt-[90px]">

      {/* Hero */}
      <OfferingsHero locale={lang} />

      {/* Search */}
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

      {/* Offerings content */}
      <section className="relative mx-auto w-full max-w-[1440px] px-5 pb-20 pt-12 sm:px-8 lg:px-10 lg:pb-28 lg:pt-16">

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[300px_minmax(0,1fr)] xl:gap-10">

          {/* Sticky filters */}
          <aside className="min-w-0 self-start lg:sticky lg:top-[86px] lg:z-20">
            <div className="jary-scrollbar lg:max-h-[calc(100dvh-104px)] lg:overflow-y-auto lg:overscroll-contain lg:rounded-[24px]">
              <Suspense
                fallback={
                  <div className="h-[450px] animate-pulse rounded-3xl bg-gray-100" />
                }
              >
                <OfferingsFilters locale={lang} />
              </Suspense>
            </div>
          </aside>

          {/* Results */}
          <div className="min-w-0">
            <Suspense fallback={<ResultsSkeleton />}>
              <OfferingsResultsContent
                locale={lang}
                searchParams={searchParams}
              />
            </Suspense>
          </div>

        </div>
      </section>
    </div>
  );
}
