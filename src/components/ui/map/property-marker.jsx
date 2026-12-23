"use client";

import { useState } from "react";
import { Marker } from "react-map-gl/maplibre";
import { Building2 } from "lucide-react";

export function PropertyMarker({
    latitude,
    longitude,
    title = "",
    price,
    currency = "EGP",
    locale = "ar",
    selected = false,
    showPrice = false,
    onClick,
}) {
    const [hovered, setHovered] = useState(false);

    const active = selected || hovered;
    const isArabic = locale === "ar";

    const numericPrice = Number(price);

    const hasPrice =
        price != null &&
        String(price).trim() !== "" &&
        Number.isFinite(numericPrice);

    const formattedPrice = hasPrice
        ? new Intl.NumberFormat(
              isArabic ? "ar-EG" : "en-US",
              {
                  notation: "compact",
                  maximumFractionDigits: 1,
              }
          ).format(numericPrice)
        : "";

    const currencyLabel =
        isArabic && currency === "EGP"
            ? "ج.م"
            : currency;

    return (
        <Marker
            latitude={latitude}
            longitude={longitude}
            anchor="bottom"
        >
            <button
                type="button"
                onClick={(event) => {
                    event.stopPropagation();
                    onClick?.();
                }}
                onMouseEnter={() => setHovered(true)}
                onMouseLeave={() => setHovered(false)}
                aria-label={
                    title ||
                    (isArabic
                        ? "موقع العقار"
                        : "Property location")
                }
                className="group relative flex cursor-pointer flex-col items-center border-0 bg-transparent p-0 outline-none"
            >
                {/* Price Label */}
                {showPrice && hasPrice && (
                    <div
                        dir={isArabic ? "rtl" : "ltr"}
                        className={`absolute bottom-[68px] whitespace-nowrap rounded-full border border-[#20AAA6]/20 bg-white px-3 py-1.5 text-xs font-black text-[#071F1D] shadow-lg transition-all duration-200 ${
                            active
                                ? "-translate-y-1 scale-105"
                                : ""
                        }`}
                    >
                        {formattedPrice} {currencyLabel}
                    </div>
                )}

                {/* Pulse Animation */}
                <div
                    className={`absolute bottom-0 left-1/2 size-12 -translate-x-1/2 rounded-full bg-[#20AAA6]/25 ${
                        active
                            ? "animate-ping"
                            : "animate-pulse"
                    }`}
                />

                {/* Main Marker */}
                <div
                    className={`relative flex size-[52px] items-center justify-center rounded-full border-[4px] border-white bg-gradient-to-br from-[#08C4BC] to-[#168F8B] text-white shadow-[0_6px_20px_rgba(32,170,166,0.35)] transition-all duration-200 ${
                        active
                            ? "-translate-y-1 scale-110"
                            : ""
                    }`}
                >
                    <Building2
                        size={25}
                        strokeWidth={1.8}
                    />
                </div>

                {/* Marker Pointer */}
                <div className="-mt-[7px] size-4 rotate-45 rounded-[3px] bg-[#168F8B] shadow-sm" />

                {/* Ground Shadow */}
                <div className="mt-1 h-[5px] w-8 rounded-full bg-black/15 blur-[3px]" />
            </button>
        </Marker>
    );
}