
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { getOfferingBySlug } from "@/features/offerings/api/offerings-service";

import { InvestmentDetails } from "@/features/offerings/components/investment-details/investment-details";

// Async content: params are accessed inside Suspense.
async function InvestmentDetailsContent({ params }) {
  const { lang, slug, shareId } = await params;

  if (!["ar", "en"].includes(lang)) {
    notFound();
  }

  const offering = await getOfferingBySlug(slug);

  if (!offering || offering.type !== "investment") {
    notFound();
  }

  const share = offering.inventory?.shares?.find(
    (item) => String(item.id) === String(shareId)
  );

  if (!share) {
    notFound();
  }

  return (
    <InvestmentDetails
      offering={offering}
      share={share}
      locale={lang}
    />
  );
}

// Lightweight loading skeleton.
function InvestmentDetailsSkeleton() {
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

export default function InvestmentDetailsPage({ params }) {
  return (
    <Suspense fallback={<InvestmentDetailsSkeleton />}>
      <InvestmentDetailsContent params={params} />
    </Suspense>
  );
}
