
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Building2,
  ChevronDown,
  MapPin,
  ArrowUpLeft,
} from "lucide-react";

function localized(value, locale) {
  if (typeof value === "string") return value;

  return value?.[locale] ?? value?.ar ?? "";
}

export function PropertyDeveloper({
  developer,
  locale = "ar",
  unitsHref = null,
}) {
  const [expanded, setExpanded] = useState(true);

  if (!developer) return null;

  const isArabic = locale === "ar";

  const name = localized(developer.name, locale);
  const description = localized(
    developer.description,
    locale
  );
  const location = localized(
    developer.location,
    locale
  );

  if (!name) return null;

  const initials =
    developer.shortName ||
    name.trim().charAt(0).toUpperCase();

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      className="min-w-0 space-y-3 h-full"
    >
      {/* Section heading */}
      <h2 className="text-sm font-medium text-[#929AAB]">
        {isArabic ? "المطور" : "Developer"}
      </h2>

      {/* Developer Card */}
      <div className="overflow-hidden h-full rounded-[24px] bg-[#D8F7F3] p-4 sm:p-5">
        {/* Header */}
        <div className="flex items-start gap-3">
          {/* Logo */}
          <div className="flex size-[88px] shrink-0 items-center justify-center overflow-hidden rounded-[18px] bg-[#1F57DE] text-white shadow-sm sm:size-[98px]">
            {developer.logo ? (
              <img
                src={developer.logo}
                alt={name}
                className="h-full w-full object-contain p-3"
              />
            ) : (
              <div className="flex flex-col items-center gap-1">
                <Building2 size={23} strokeWidth={1.8} />

                <span
                  dir="ltr"
                  className="text-xs font-bold"
                >
                  {initials}
                </span>
              </div>
            )}
          </div>

          {/* Developer info */}
          <div className="min-w-0 flex-1 pt-1">
            <h3 className="text-lg font-black leading-relaxed text-[#209B95] sm:text-xl">
              {name}
            </h3>

            {location && (
              <div className="mt-2 flex items-start gap-1.5 text-xs leading-6 text-[#819F9C] sm:text-sm">
                <MapPin
                  size={16}
                  className="mt-1 shrink-0"
                />

                <span>{location}</span>
              </div>
            )}
          </div>

          {/* Collapse button */}
          <button
            type="button"
            onClick={() => setExpanded((previous) => !previous)}
            aria-expanded={expanded}
            aria-label={
              isArabic
                ? expanded
                  ? "إخفاء تفاصيل المطور"
                  : "عرض تفاصيل المطور"
                : expanded
                  ? "Hide developer details"
                  : "Show developer details"
            }
            className="flex size-9 shrink-0 items-center justify-center rounded-full text-[#209B95] transition hover:bg-white/40"
          >
            <ChevronDown
              size={23}
              className={`transition-transform duration-200 ${
                expanded ? "" : "rotate-180"
              }`}
            />
          </button>
        </div>

        {/* Expandable details */}
        {expanded && (
          <div className="mt-4 border-t border-[#B6E8E2] pt-4">
            {description && (
              <p className="text-sm leading-7 text-[#779996]">
                {description}
              </p>
            )}

            {unitsHref && (
              <div className="mt-4 flex justify-start">
                <Link
                  href={unitsHref}
                  className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-[#08C7BD] to-[#20AAA6] px-6 text-sm font-bold text-white transition hover:brightness-95"
                >
                  {isArabic
                    ? "انتقل للوحدات"
                    : "View Units"}

                  <ArrowUpLeft
                    size={15}
                    className={isArabic ? "" : "scale-x-[-1]"}
                  />
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
