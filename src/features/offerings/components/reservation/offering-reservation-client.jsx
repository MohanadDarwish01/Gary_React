
"use client";

import { useRouter } from "next/navigation";

import { OfferingInventory } from "../details/offering-inventory";

const detailSegments = {
  units: "units",
  investment: "investments",
};

export function OfferingReservationClient({
  offering,
  locale = "ar",
}) {
  const router = useRouter();

  function handleViewDetails(item) {
    if (item?.id == null) return;

    const segment = detailSegments[offering.type];

    if (!segment) return;

    const url =
      `/${locale}/offerings/` +
      `${encodeURIComponent(offering.slug)}/` +
      `${segment}/${encodeURIComponent(String(item.id))}`;

    router.push(url);
  }

  return (
    <OfferingInventory
      key={offering.id}
      offering={offering}
      locale={locale}
      onReserve={handleViewDetails}
    />
  );
}
