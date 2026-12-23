
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { isLocale, locales } from "@/i18n/config";
import { getOfferingBySlug } from "@/features/offerings/api/offerings-service";

// Temporary mock data for static route generation only.
import { offeringDetails as mockOfferingDetails } from "@/features/offerings/data/offering-details";
import { OfferingDetails } from "../../../../features/offerings/components/details/offering-details";

// Generate known mock routes for Arabic and English.
// New API slugs can be resolved dynamically.

export function generateStaticParams() {
  if (process.env.JARY_DATA_SOURCE === "api") {
    return [];
  }

  return locales.flatMap((lang) =>
    mockOfferingDetails.map((offering) => ({
      lang,
      slug: offering.slug,
    }))
  );
}

// SEO metadata
export async function generateMetadata({ params }) {
  const { lang, slug } = await params;

  if (!isLocale(lang)) {
    return {};
  }

  const offering = await getOfferingBySlug(slug);

  if (!offering) {
    return {
      title:
        lang === "ar"
          ? "الطرح غير موجود"
          : "Offering Not Found",
    };
  }

  const title =
    offering.title?.[lang] ??
    offering.title?.ar ??
    "JARY";

  return {
    title,

    description:
      lang === "ar"
        ? `اكتشف تفاصيل الطرح العقاري ${title} على منصة جاري.`
        : `Explore ${title} and its real estate offering details on JARY.`,
  };
}

// Async details content
async function OfferingDetailsContent({ params }) {
  const { lang, slug } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  // Fetch through the service, not directly from mock data.
  const offering = await getOfferingBySlug(slug);

  if (!offering) {
    notFound();
  }

  return (
    <OfferingDetails
      offering={offering}
      locale={lang}
    />
  );
}

// Loading skeleton
function OfferingDetailsSkeleton() {
  return (
    <div className="mx-auto w-full max-w-[1440px] animate-pulse px-5 py-10 sm:px-8 lg:px-10">
      {/* Breadcrumb */}
      <div className="mb-8 h-5 w-48 rounded-lg bg-gray-100" />

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        {/* Overview */}
        <div className="space-y-5">
          <div className="h-16 rounded-xl bg-gray-100" />

          <div className="h-[260px] rounded-2xl bg-gray-100" />

          <div className="h-28 rounded-2xl bg-gray-100" />

          <div className="h-48 rounded-2xl bg-gray-100" />
        </div>

        {/* Gallery and Inventory */}
        <div className="space-y-6">
          <div className="aspect-[1.5] rounded-3xl bg-gray-100" />

          <div className="h-16 rounded-xl bg-gray-100" />

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="h-40 rounded-xl bg-gray-100"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Main Details Page
export default function OfferingDetailsPage({ params }) {
  return (
    <div className="min-h-screen pt-[80px] lg:pt-[90px]">
      <Suspense fallback={<OfferingDetailsSkeleton />}>
        <OfferingDetailsContent params={params} />
      </Suspense>
    </div>
  );
}
