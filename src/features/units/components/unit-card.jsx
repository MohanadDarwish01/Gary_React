
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  MapPin,
  ArrowLeft,
  ArrowRight,
  ArrowLeftRight,
  Building2,
  CheckCircle2,
  Tag,
} from "lucide-react";

const localized = (value, locale) => {
  if (value == null) return "";
  return typeof value === "object"
    ? value[locale] ?? value.ar ?? value.en ?? ""
    : value;
};

export function UnitCard({
  unit,
  locale = "ar",
  href,
  className = "",
  onFavoriteChange,
  onCompareChange,
}) {
  const isArabic = locale === "ar";
  const Arrow = isArabic ? ArrowLeft : ArrowRight;

  const [favorite, setFavorite] = useState(
    unit.isFavorite ?? false
  );
  const [compared, setCompared] = useState(false);

  const title = localized(unit.title, locale);
  const location = localized(unit.location, locale);
  const url = href ?? `/${locale}/units/${unit.slug ?? unit.id}`;

  const price =
    unit.price == null
      ? null
      : new Intl.NumberFormat(
          isArabic ? "ar-EG" : "en-EG",
          { maximumFractionDigits: 0 }
        ).format(unit.price);

  function toggleFavorite() {
    const next = !favorite;
    setFavorite(next);
    onFavoriteChange?.(unit, next);
  }

  function toggleCompare() {
    const next = !compared;
    setCompared(next);
    onCompareChange?.(unit, next);
  }

  return (
    <article
      className={`group flex h-full min-w-0 flex-col overflow-hidden rounded-[22px] border border-[#E2E8EC] bg-white p-[4px] transition-all duration-300 hover:border-[#20AAA6]/50 hover:shadow-lg ${className}`}
    >
      {/* Image */}
      <div className="relative aspect-[1.65] w-full overflow-hidden rounded-[18px] bg-[#EDF3F3]">
        <Link
          href={url}
          aria-label={title}
          className="absolute inset-0"
        >
          {unit.image ? (
            <Image
              src={unit.image}
              alt={title}
              fill
              sizes="(max-width: 640px) 85vw, (max-width: 1024px) 45vw, 320px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex size-full items-center justify-center text-[#20AAA6]">
              <Building2 size={38} />
            </div>
          )}
        </Link>

        {/* Image actions */}
        <div className="absolute end-2 top-2 z-10 flex gap-1.5">
          <button
            type="button"
            onClick={toggleCompare}
            aria-label={isArabic ? "قارن الوحدة" : "Compare property"}
            aria-pressed={compared}
            className={`flex size-9 items-center justify-center rounded-full shadow-sm transition-colors ${
              compared
                ? "bg-[#20AAA6] text-white"
                : "bg-white text-[#8795A4] hover:text-[#20AAA6]"
            }`}
          >
            <ArrowLeftRight size={17} />
          </button>

          <button
            type="button"
            onClick={toggleFavorite}
            aria-label={
              isArabic
                ? favorite ? "إزالة من المفضلة" : "إضافة للمفضلة"
                : favorite ? "Remove favorite" : "Add to favorites"
            }
            aria-pressed={favorite}
            className="flex size-9 items-center justify-center rounded-full bg-white shadow-sm"
          >
            <Heart
              size={20}
              className={favorite ? "fill-[#F04764] text-[#F04764]" : "text-[#F04764]"}
            />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col px-2 pb-1 pt-3">
        <Link href={url}>
          <h3 className="line-clamp-1 text-[13px] font-black text-[#071F1D] transition-colors group-hover:text-[#20AAA6] sm:text-sm">
            {title}
          </h3>
        </Link>

        <div className="mt-2 flex items-center gap-1 text-[11px] text-[#939BAC]">
          <MapPin size={14} className="shrink-0" />
          <span className="truncate">{location}</span>
        </div>

        {/* Property types and actions */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          {unit.isExchange && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#071F1D] px-2.5 py-1 text-[10px] font-semibold text-white">
              <ArrowLeftRight size={12} />
              {isArabic ? "البدل" : "Exchange"}
            </span>
          )}

          {unit.isForSale && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#20AAA6] px-2.5 py-1 text-[10px] font-semibold text-white">
              <Tag size={12} />
              {isArabic ? "البيع" : "Sale"}
            </span>
          )}

          {unit.type && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#D7F5F3] px-2.5 py-1 text-[10px] font-semibold text-[#20AAA6]">
              <Building2 size={12} />
              {localized(unit.type, locale)}
            </span>
          )}
        </div>

        {/* Installments */}
        <div className="mt-2 min-h-6">
          {unit.installments && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#D7F5F3] px-2 py-1 text-[10px] font-semibold text-[#20AAA6]">
              <CheckCircle2 size={13} fill="#20AAA6" className="text-white" />
              {isArabic ? "متاح للتقسيط" : "Installments Available"}
            </span>
          )}
        </div>

        {/* Price */}
        <div className="mt-auto flex items-baseline gap-1 py-3">
          {price != null ? (
            <>
              <span dir="ltr" className="text-xl font-black text-[#20AAA6]">
                {price}
              </span>
              <span className="text-[10px] text-[#071F1D]">
                {isArabic ? "ج.م" : "EGP"}
              </span>
            </>
          ) : (
            <span className="text-xs font-semibold text-[#939BAC]">
              {isArabic ? "السعر عند الطلب" : "Price on request"}
            </span>
          )}
        </div>

        
      </div>

      {/* Details */}
        <Link
          href={url}
          className="mt-auto flex min-h-10 items-center justify-center gap-2 rounded-lg rounded-b-2xl bg-gradient-to-r from-[#0CC6BA] to-[#23A6A2] px-4 text-sm font-bold text-white transition hover:brightness-95"
        >
          {isArabic ? "عرض التفاصيل" : "View Details"}
          <Arrow size={17} />
        </Link>
    </article>
  );
}
