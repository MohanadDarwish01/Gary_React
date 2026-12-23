"use client";

import { useState } from "react";
import Map, {
    Popup,
    NavigationControl,
} from "react-map-gl/maplibre";
import { MapPin, X } from "lucide-react";

import { PropertyMarker } from "./property-marker";

const DEFAULT_STYLE =
    "https://tiles.openfreemap.org/styles/bright";

const RTL_PLUGIN =
    "https://unpkg.com/@mapbox/mapbox-gl-rtl-text@0.3.0/dist/mapbox-gl-rtl-text.js";

export function MapCanvas({
    latitude,
    longitude,
    title = "",
    price,
    currency = "EGP",
    locale = "ar",
    zoom = 14,
    mapStyle = DEFAULT_STYLE,
    showPrice = false,
}) {
    const [popupOpen, setPopupOpen] = useState(false);

    const isArabic = locale === "ar";

    const position = {
        latitude: Number(latitude),
        longitude: Number(longitude),
    };

    const lat =
        latitude == null ? NaN : Number(latitude);

    const lng =
        longitude == null ? NaN : Number(longitude);

    const validPosition =
        Number.isFinite(lat) &&
        Number.isFinite(lng) &&
        lat >= -90 &&
        lat <= 90 &&
        lng >= -180 &&
        lng <= 180;

    if (!validPosition) return null;

    return (
        <div
            className="
                relative h-full w-full overflow-hidden

                [&_.maplibregl-popup-content]:!rounded-2xl
                [&_.maplibregl-popup-content]:!p-0
                [&_.maplibregl-popup-content]:!shadow-xl
                [&_.maplibregl-popup-content]:!border
                [&_.maplibregl-popup-content]:!border-[#E5E9EC]
                [&_.maplibregl-popup-content]:!font-[inherit]

                [&_.maplibregl-ctrl-group]:!rounded-xl
                [&_.maplibregl-ctrl-group]:!overflow-hidden
                [&_.maplibregl-ctrl-group]:!shadow-lg

                [&_.maplibregl-ctrl-group_button]:!size-9
                [&_.maplibregl-ctrl-group_button:hover]:!bg-[#E8F7F5]
            "
        >
            <Map
                key={`${position.latitude}-${position.longitude}`}
                initialViewState={{
                    latitude: lat,
                    longitude: lng,
                    zoom: 14,
                }}
                mapStyle={DEFAULT_STYLE}
                RTLTextPlugin={RTL_PLUGIN}
                style={{
                    width: "100%",
                    height: "100%",
                }}
                scrollZoom={false}
                attributionControl
            >
                {/* Navigation Controls */}
                <NavigationControl
                    position="top-left"
                    showCompass={false}
                />

                {/* Property Marker */}
                <PropertyMarker
                    latitude={position.latitude}
                    longitude={position.longitude}
                    title={title}
                    price={price}
                    currency={currency}
                    locale={locale}
                    showPrice={showPrice && !popupOpen}
                    selected={popupOpen}
                    onClick={() =>
                        setPopupOpen((prev) => !prev)
                    }
                />

                {/* Property Popup */}
                {popupOpen && (
                    <Popup
                        latitude={position.latitude}
                        longitude={position.longitude}
                        anchor="bottom"
                        offset={78}
                        maxWidth="280px"
                        closeButton={false}
                        closeOnClick={false}
                        focusAfterOpen={false}
                        onClose={() => setPopupOpen(false)}
                    >
                        <div
                            dir={isArabic ? "rtl" : "ltr"}
                            lang={locale}
                            className="relative flex min-w-[210px] items-center gap-3 rounded-2xl bg-white p-3 pe-9"
                        >
                            {/* Location Icon */}
                            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F7F5] text-[#20AAA6]">
                                <MapPin
                                    size={21}
                                    strokeWidth={2}
                                />
                            </div>

                            {/* Location Information */}
                            <div className="min-w-0 text-start">
                                <p className="text-[11px] font-medium text-[#98A2B3]">
                                    {isArabic
                                        ? "موقع المشروع"
                                        : "Property Location"}
                                </p>

                                <h3 className="mt-1 text-sm font-bold leading-relaxed text-[#071F1D]">
                                    {title}
                                </h3>
                            </div>

                            {/* Custom Close Button */}
                            <button
                                type="button"
                                aria-label={
                                    isArabic ? "إغلاق" : "Close"
                                }
                                onClick={() =>
                                    setPopupOpen(false)
                                }
                                className="absolute end-2 top-2 flex size-6 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition-colors hover:bg-[#E8F7F5] hover:text-[#20AAA6]"
                            >
                                <X size={14} />
                            </button>
                        </div>
                    </Popup>
                )}
            </Map>
        </div>
    );
}