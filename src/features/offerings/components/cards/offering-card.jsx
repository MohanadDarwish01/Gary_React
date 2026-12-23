
import Image from "next/image";
import Link from "next/link";
import {
    Heart,
    MapPin,
    ArrowLeft,
    ArrowRight,
    Building2,
} from "lucide-react";

function localized(value, locale) {
    if (typeof value === "string") return value;
    return value?.[locale] ?? value?.ar ?? "";
}

const statusColors = {
    open: "bg-[#20AAA6] text-white",
    upcoming: "bg-[#E8BC36] text-white",
    closed: "bg-[#83909E] text-white",
};

export function OfferingCard({
    offering,
    locale = "ar",
    href,
    className = "",
    showFavorite = true,
}) {

    const detailsHref = href ?? `/${locale}/offerings/${offering.slug}`;
    const isArabic = locale === "ar";
    const Arrow = isArabic ? ArrowLeft : ArrowRight;

    const title = localized(offering.title, locale);
    const location = localized(offering.location, locale);
    const type = localized(offering.typeLabel, locale);
    const status = localized(offering.statusLabel, locale);

    // const href = `/${locale}/offerings/${offering.slug}`;

    const priceFormatter = new Intl.NumberFormat(
        isArabic ? "ar-EG" : "en-EG",
        { maximumFractionDigits: 0 }
    );

    return (
        <article
            className={`group flex h-full min-w-0 flex-col overflow-hidden rounded-[20px] border border-[#E5E9EC] bg-white p-[4px] transition-all duration-300 hover:border-[#20AAA6]/40 hover:shadow-lg ${className}`}
        >
            {/* Image */}
            <div className="relative aspect-[1.6] overflow-hidden rounded-[16px] bg-[#E7F7F6]">
                {offering.image ? (
                    <Image
                        src={offering.image}
                        alt={title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center text-[#20AAA6]">
                        <Building2 size={40} />
                    </div>
                )}

                <span
                    className={`absolute start-2 top-2 rounded-full px-3 py-1 text-[10px] font-bold ${statusColors[offering.status] ?? statusColors.open}`}
                >
                    {status}
                </span>

                {showFavorite && (
                    <span
                        aria-label={
                            isArabic
                                ? "إضافة للمفضلة غير متاحة حالياً"
                                : "Favorites not available yet"
                        }
                        className="absolute end-2 top-2 flex size-8 items-center justify-center rounded-full bg-white text-[#F04764] shadow-sm"
                    >
                        <Heart size={18} />
                    </span>
                )}
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col px-2 pb-2 pt-3">
                <div className="flex items-start justify-between gap-2">
                    <h3 className="line-clamp-2 text-[13px] font-black leading-5 text-[#071F1D]">
                        {title}
                    </h3>

                    <span className="shrink-0 rounded-full bg-[#D7F5F3] px-2 py-1 text-[10px] font-semibold text-[#20AAA6]">
                        {type}
                    </span>
                </div>

                <div className="mt-2 flex items-center gap-1 text-[11px] text-[#929AAB]">
                    <MapPin size={13} />
                    <span>{location}</span>
                </div>

                <div className="mt-4 space-y-1.5 text-[11px] text-[#929AAB]">
                    <div className="flex justify-between gap-2">
                        <span>{isArabic ? "سعر الوحدة يبدأ من" : "Starting Price"}</span>
                        <span className="font-bold text-[#20AAA6]">
                            {priceFormatter.format(offering.startingPrice)} EGP
                        </span>
                    </div>

                    <div className="flex justify-between gap-2">
                        <span>{isArabic ? "مقدم الحجز" : "Reservation Deposit"}</span>
                        <span className="font-bold text-[#20AAA6]">
                            {priceFormatter.format(offering.deposit)} EGP
                        </span>
                    </div>
                </div>

                <div className="mt-auto flex items-end justify-between gap-3 pt-4">
                    <div>
                        <p className="text-lg font-black text-[#071F1D]">
                            {offering.availableUnits}
                        </p>
                        <p className="text-[10px] text-[#929AAB]">
                            {isArabic ? "وحدة متاحة" : "Available Units"}
                        </p>
                    </div>

                    <Link
                        href={detailsHref}
                        className="inline-flex min-h-9 items-center gap-2 rounded-xl bg-[#20AAA6] px-3 text-[11px] font-bold text-white transition-colors hover:bg-[#168F8B]"
                    >
                        {locale === "ar" ? "عرض التفاصيل" : "View Details"}

                        {locale === "ar" ? (
                            <ArrowLeft size={15} />
                        ) : (
                            <ArrowRight size={15} />
                        )}
                    </Link>
                </div>
            </div>
        </article>
    );
}
