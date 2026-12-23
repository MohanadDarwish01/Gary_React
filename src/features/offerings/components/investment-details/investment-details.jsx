
import { PropertyDetailsLayout } from "../property-details/property-details-layout";

export function InvestmentDetails({
  offering,
  share,
  locale = "ar",
}) {
  return (
    <PropertyDetailsLayout
      offering={offering}
      item={share}
      type="investment"
      locale={locale}
    />
  );
}
