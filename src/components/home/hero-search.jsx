
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";

export function HeroSearch({ locale }) {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const isArabic = locale === "ar";

  function handleSubmit(event) {
    event.preventDefault();

    const params = new URLSearchParams();

    if (query.trim()) {
      params.set("search", query.trim());
    }

    const suffix = params.toString();
    router.push(
      `/${locale}/units${suffix ? `?${suffix}` : ""}`
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className="flex w-full items-center gap-3 rounded-[24px] border border-gray-100 bg-white p-3 shadow-[0_3px_18px_rgba(0,0,0,0.15)] sm:p-4"
    >
      {/* Search field */}
      <div className="flex min-w-0 flex-1 items-center gap-3 px-2">
        <Search
          size={21}
          className="shrink-0 text-[#071F1D]"
        />

        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder={
            isArabic
              ? "ابحث عن وحدتك"
              : "Find your property"
          }
          aria-label={
            isArabic
              ? "البحث عن وحدة"
              : "Search properties"
          }
          className="w-full min-w-0 bg-transparent text-sm text-[#071F1D] outline-none placeholder:text-gray-500"
        />
      </div>

      {/* Filter page */}
      <button
        type="button"
        onClick={() => router.push(`/${locale}/units`)}
        aria-label={
          isArabic ? "عرض الفلاتر" : "View filters"
        }
        className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#071F1D] text-white transition hover:bg-[#16413D]"
      >
        <SlidersHorizontal size={19} />
      </button>

      {/* Search button */}
      <button
        type="submit"
        className="flex min-h-10 shrink-0 items-center gap-2 rounded-xl bg-[#0ABAB2] px-4 text-sm font-bold text-white transition hover:bg-[#159E99]"
      >
        <Search size={17} />
        <span>
          {isArabic ? "بحث" : "Search"}
        </span>
      </button>
    </form>
  );
}
