"use client";

import dynamic from "next/dynamic";
import { ExternalLink, MapPin } from "lucide-react";

const MapCanvas = dynamic(
    () => import("./map-canvas").then((module) => module.MapCanvas),
    {
        ssr: false,
        loading: () => (
            <div className="flex h-full items-center justify-center bg-[#E8F7F5] text-sm text-[#20AAA6]">
                Loading map...
            </div>
        ),
    }
);

export function MapView({
    latitude,
    longitude,
    title = "Property Location",
    price,
    currency = "EGP",
    locale = "ar",
    zoom = 14,
    mapStyle,
    showPrice = false,
    isApproximate = false,
    className = "",
}) {
    const isArabic = locale === "ar";

    const lat =
        latitude == null || String(latitude).trim() === ""
            ? NaN
            : Number(latitude);

    const lng =
        longitude == null || String(longitude).trim() === ""
            ? NaN
            : Number(longitude);

    const valid =
        Number.isFinite(lat) &&
        Number.isFinite(lng) &&
        lat >= -90 &&
        lat <= 90 &&
        lng >= -180 &&
        lng <= 180;

    const googleMapsUrl = valid
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              `${lat},${lng}`
          )}`
        : null;

    return (
        <div
            dir={isArabic ? "rtl" : "ltr"}
            className={`relative h-[240px] w-full overflow-hidden rounded-[22px] border border-[#E5E9EC] bg-[#E8F7F5] sm:h-[290px] ${className}`}
        >
            {valid ? (
                <>
                    {/* Interactive MapLibre Map */}
                    <MapCanvas
                        latitude={lat}
                        longitude={lng}
                        title={title}
                        price={price}
                        currency={currency}
                        locale={locale}
                        zoom={zoom}
                        mapStyle={mapStyle}
                        showPrice={showPrice}
                    />

                    {/* Approximate Location Indicator */}
                    {isApproximate && (
                        <span className="pointer-events-none absolute bottom-5 start-3 z-10 rounded-full bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 shadow-md">
                            {isArabic
                                ? "موقع تقريبي"
                                : "Approximate Location"}
                        </span>
                    )}

                    {/* Google Maps Link */}
                    {!isApproximate && googleMapsUrl && (
                        <a
                            href={googleMapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={
                                isArabic
                                    ? "عرض موقع المشروع على خرائط جوجل"
                                    : "View property location on Google Maps"
                            }
                            className="absolute bottom-7 start-3 z-10 inline-flex min-h-10 items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#071F1D] shadow-lg transition-colors hover:text-[#20AAA6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20AAA6]"
                        >
                            <ExternalLink
                                size={15}
                                aria-hidden="true"
                            />

                            {isArabic
                                ? "عرض على خرائط جوجل"
                                : "View on Google Maps"}
                        </a>
                    )}
                </>
            ) : (
                /* No Valid Coordinates */
                <div className="flex h-full flex-col items-center justify-center gap-3 px-5 text-center">
                    <MapPin
                        size={36}
                        className="text-[#20AAA6]"
                    />

                    <p className="text-sm font-semibold text-[#667085]">
                        {isArabic
                            ? "موقع المشروع غير متاح حالياً"
                            : "Project location is not available yet"}
                    </p>
                </div>
            )}
        </div>
    );
}