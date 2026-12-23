
"use client";

import { OfferingInventory } from "./offering-inventory";



export function OfferingReservationClient({
  offering,
  locale,
}) {
  function handleReserve(item) {
    // Future integration:
    // Open reservation modal or start booking flow.
    console.log("Selected inventory:", item.id);
  }

  return (
    <OfferingInventory
      offering={offering}
      locale={locale}
      onReserve={handleReserve}
    />
  );
}
