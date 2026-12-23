
import { MapView } from "@/components/ui/map/map-view";

export function OfferingLocation({
  offering,
  locale = "ar",
}) {
  const isArabic = locale === "ar";
  const location = offering.location;

  const title =
    location?.name?.[locale] ??
    location?.name?.ar ??
    (isArabic ? "موقع المشروع" : "Project Location");

  return (
    <section className="space-y-3">
      <h2 className="text-base font-bold text-[#071F1D]">
        {isArabic ? "موقع المشروع" : "Project Location"}
      </h2>

      <MapView
        latitude={location?.latitude}
        longitude={location?.longitude}
        title={title}
        locale={locale}
        zoom={location?.isApproximate ? 11 : 15}
        isApproximate={location?.isApproximate ?? false}
      />

      {location?.isApproximate && (
        <p className="text-xs text-[#C07A27]">
          {isArabic
            ? "الموقع المعروض تقريبي لأغراض الاختبار فقط، وليس الموقع الفعلي للمشروع."
            : "Approximate location for testing only, not the actual project location."}
        </p>
      )}

      <p className="text-sm text-[#929AAB]">
        {title}
      </p>
    </section>
  );
}
