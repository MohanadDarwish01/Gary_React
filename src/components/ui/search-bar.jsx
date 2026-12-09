
"use client";

import { useEffect, useState } from "react";
import {
  useRouter,
  usePathname,
  useSearchParams,
} from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";

const variants = {
  default: {
    container:
      "rounded-2xl border border-gray-200 bg-white p-2",
    input: "text-sm",
    button: "rounded-xl px-5",
  },
  hero: {
    container:
      "rounded-[24px] border border-gray-100 bg-white p-3 shadow-[0_4px_20px_rgba(0,0,0,0.16)]",
    input: "text-sm",
    button: "rounded-xl px-5",
  },
  floating: {
    container:
      "rounded-[24px] border border-[#E5E7EB] bg-white p-3 shadow-[0_3px_18px_rgba(0,0,0,0.16)] sm:p-4",
    input: "text-sm",
    button: "rounded-xl px-5",
  },
  compact: {
    container:
      "rounded-xl border border-gray-200 bg-white p-1.5",
    input: "text-xs",
    button: "rounded-lg px-3",
  },
};

const placeholders = {
  ar: {
    general: "ابحث هنا...",
    projects: "ابحث عن مشروع...",
    units: "ابحث عن وحدتك...",
    offerings: "ابحث عن طرح أو مشروع...",
    developers: "ابحث عن مطور عقاري...",
  },
  en: {
    general: "Search here...",
    projects: "Search projects...",
    units: "Find your property...",
    offerings: "Search offerings or projects...",
    developers: "Search developers...",
  },
};

export function SearchBar({
  locale = "ar",
  variant = "default",
  searchType = "general",
  placeholder,
  searchParam = "search",
  destination,
  showFilter = false,
  onFilterClick,
  onSearch,
  defaultValue,
  className = "",
  disabled = false,
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const isArabic = locale === "ar";
  const style = variants[variant] ?? variants.default;

  const urlValue = searchParams.get(searchParam) ?? "";

  const [query, setQuery] = useState(
    defaultValue ?? urlValue
  );

  useEffect(() => {
    setQuery(defaultValue ?? urlValue);
  }, [defaultValue, urlValue]);

  const inputPlaceholder =
    placeholder ??
    (placeholders[locale] ?? placeholders.ar)[searchType] ??
    placeholders[locale]?.general ??
    placeholders.ar.general;

  function handleSubmit(event) {
    event.preventDefault();

    const value = query.trim();

    // Optional custom search behavior
    if (onSearch) {
      onSearch(value);
      return;
    }

    const targetPath = destination ?? pathname;

    // Preserve existing filters only when searching the current page.
    const params = new URLSearchParams(
      targetPath === pathname ? searchParams.toString() : ""
    );

    if (value) {
      params.set(searchParam, value);
    } else {
      params.delete(searchParam);
    }

    params.delete("page");

    const queryString = params.toString();

    router.push(
      `${targetPath}${queryString ? `?${queryString}` : ""}`
    );
  }

  const displayFilter = showFilter || variant === "hero";

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className={`flex w-full min-w-0 items-center gap-2 sm:gap-3 ${style.container} ${className}`}
    >
      {/* Search input */}
      <div className="flex min-w-0 flex-1 items-center gap-2 px-2">
        <Search
          size={20}
          strokeWidth={1.8}
          aria-hidden="true"
          className="shrink-0 text-[#071F1D]"
        />

        <input
          type="search"
          name={searchParam}
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={inputPlaceholder}
          aria-label={inputPlaceholder}
          disabled={disabled}
          className={`w-full min-w-0 bg-transparent text-[#071F1D] outline-none placeholder:text-[#929AAB] ${style.input}`}
        />
      </div>

      {/* Filter button */}
      {displayFilter && onFilterClick && (
        <button
          type="button"
          onClick={onFilterClick}
          disabled={disabled}
          aria-label={
            isArabic ? "فتح الفلاتر" : "Open filters"
          }
          className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#071F1D] text-white transition hover:bg-[#16413D] disabled:opacity-50"
        >
          <SlidersHorizontal size={19} />
        </button>
      )}

      {/* Search submit */}
      <button
        type="submit"
        disabled={disabled}
        className={`inline-flex min-h-10 shrink-0 items-center justify-center gap-2 bg-gradient-to-l from-[#20AAA6] to-[#08C4BC] text-xs font-bold text-white transition hover:brightness-95 disabled:opacity-50 sm:text-sm ${style.button}`}
      >
        <Search size={17} aria-hidden="true" />

        {variant !== "compact" && (
          <span>
            {isArabic ? "بحث" : "Search"}
          </span>
        )}
      </button>
    </form>
  );
}
