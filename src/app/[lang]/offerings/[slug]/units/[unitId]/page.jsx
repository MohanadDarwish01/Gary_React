
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { getOfferingBySlug } from "@/features/offerings/api/offerings-service";

import { UnitDetails } from "@/features/offerings/components/unit-details/unit-details";

async function UnitDetailsContent({ params }) {
  const { lang, slug, unitId } = await params;

  if (!["ar", "en"].includes(lang)) {
    notFound();
  }

  const offering = await getOfferingBySlug(slug);

  if (!offering || offering.type !== "units") {
    notFound();
  }

  const unit = offering.inventory?.units?.find(
    (item) => String(item.id) === String(unitId)
  );

  if (!unit) {
    notFound();
  }

  return (
    <UnitDetails
      offering={offering}
      unit={unit}
      locale={lang}
    />
  );
}

function UnitDetailsSkeleton() {
  return (
    <div className="min-h-screen bg-white pb-20 pt-28">
      <div className="mx-auto max-w-[1440px] animate-pulse px-5 sm:px-8 lg:px-12">
        <div className="mb-8 h-5 w-56 rounded-lg bg-gray-100" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="space-y-5">
            <div className="aspect-[4/3] rounded-3xl bg-gray-100" />
            <div className="h-44 rounded-2xl bg-gray-100" />
          </div>

          <div className="space-y-5">
            <div className="h-12 w-3/4 rounded-xl bg-gray-100" />
            <div className="h-14 rounded-xl bg-gray-100" />
            <div className="grid grid-cols-2 gap-3">
              <div className="h-28 rounded-xl bg-gray-100" />
              <div className="h-28 rounded-xl bg-gray-100" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function UnitDetailsPage({ params }) {
  return (
    <Suspense fallback={<UnitDetailsSkeleton />}>
      <UnitDetailsContent params={params} />
    </Suspense>
  );
}
