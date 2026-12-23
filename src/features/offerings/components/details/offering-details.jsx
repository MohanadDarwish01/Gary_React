
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { OfferingPriceSummary } from "./offering-price-summary";
import { OfferingGallery } from "./offering-gallery";

import { OfferingCountdown } from "./offering-countdown";
import { OfferingReservationClient } from "../reservation/offering-reservation-client";
import { OfferingLocation } from "./offering-location";
import { getOfferingConfig } from "../../config/offering-types";



export function OfferingDetails({
    offering,
    locale = "ar",
}) {
    const isArabic = locale === "ar";
    const Chevron = isArabic ? ChevronLeft : ChevronRight;

    const config = getOfferingConfig(offering.type);

    if (!config) return null;

    const t = config.labels[locale] ?? config.labels.ar;
    const title =
        offering.title[locale] ?? offering.title.ar;

    return (
        <div
            dir={isArabic ? "rtl" : "ltr"}
            className="mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 lg:px-10"
        >
            {/* Breadcrumb */}
            <nav
                aria-label={isArabic ? "مسار التنقل" : "Breadcrumb"}
                className="mb-8"
            >
                <ol className="flex flex-wrap items-center gap-2 text-sm text-[#D88E32]">
                    <li>
                        <Link href={`/${locale}`}>
                            {isArabic ? "الرئيسية" : "Home"}
                        </Link>
                    </li>

                    <Chevron size={15} />

                    <li>
                        <Link href={`/${locale}/offerings`}>
                            {isArabic ? "الطروحات" : "Offerings"}
                        </Link>
                    </li>

                    <Chevron size={15} />

                    <li aria-current="page">
                        {isArabic ? "تفاصيل الطرح" : "Offering Details"}
                    </li>
                </ol>
            </nav>

            {/* Main Layout */}
            <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] xl:gap-10">


                {/* Overview column */}
                <div className="min-w-0 space-y-5">

                    {/* Existing developer and offering title */}
                    <div className="flex items-center gap-4">
                        {/* Keep your existing title and developer JSX */}
                    </div>

                    {/* Location */}
                    <OfferingLocation offering={offering} locale={locale} />

                    {/* Prices — automatically adapts to units/investment */}
                    <OfferingPriceSummary
                        offering={offering}
                        locale={locale}
                    />

                    {/* Reservation countdown */}
                    <OfferingCountdown
                        offering={offering}
                        locale={locale}
                    />
                </div>


                {/* Left: Gallery + Inventory in Arabic */}
                <div className="min-w-0 space-y-8">
                    <OfferingGallery
                        offering={offering}
                        locale={locale}
                    />

                    <OfferingReservationClient
                        key={offering.id}
                        offering={offering}
                        locale={locale}
                    />
                </div>
            </div>
        </div>
    );
}
