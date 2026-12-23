
import { Info, MapPin } from "lucide-react";

function localized(value, locale) {
    if (typeof value === "string") return value;

    return value?.[locale] ?? value?.ar ?? "";
}

export function PropertyLocation({
    location,
    locale = "ar",
    children,
}) {
    if (!location) return null;

    const isArabic = locale === "ar";
    const name = localized(location.name, locale);

    const hasCoordinates =
        typeof location.latitude === "number" &&
        Number.isFinite(location.latitude) &&
        location.latitude >= -90 &&
        location.latitude <= 90 &&
        typeof location.longitude === "number" &&
        Number.isFinite(location.longitude) &&
        location.longitude >= -180 &&
        location.longitude <= 180;

    return (
        <section className="space-y-4">
            <h2 className="text-xl font-black text-[#071F1D]">
                {isArabic ? "موقع العقار" : "Property Location"}
            </h2>

            <div className="overflow-hidden rounded-2xl border border-[#E7EEEC] bg-white">
                {name && (
                    <div className="flex items-center gap-3 p-5">
                        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF8F6] text-[#20AAA6]">
                            <MapPin size={21} />
                        </div>

                        <div className="min-w-0">
                            <p className="text-xs text-[#929AAB]">
                                {isArabic ? "المنطقة" : "Area"}
                            </p>

                            <p className="mt-1 text-sm font-bold text-[#071F1D]">
                                {name}
                            </p>
                        </div>
                    </div>
                )}

                {hasCoordinates && children && (
                    <div className="relative h-[300px] w-full sm:h-[360px]">
                        {children}
                    </div>
                )}
                {location.isApproximate && (
                    <div className="flex items-start gap-2 border-t border-[#E7EEEC] bg-[#F8FBFA] px-5 py-3 text-xs leading-6 text-[#697C79]">
                        <Info size={16} className="mt-1 shrink-0" />

                        <p>
                            {isArabic
                                ? "الموقع المعروض تقريبي ولا يمثل موقع العقار الدقيق."
                                : "The displayed location is approximate and does not represent the property's exact position."}
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}
