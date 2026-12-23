
import { PropertyDetailsLayout } from "../property-details/property-details-layout";

export function UnitDetails({
  offering,
  unit,
  locale = "ar",
}) {
  return (
    <PropertyDetailsLayout
      offering={offering}
      item={unit}
      type="units"
      locale={locale}
    />
  );
}
