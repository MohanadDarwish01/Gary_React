
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { getPageNumbers } from "@/lib/pagination";

export function Pagination({
  currentPage = 1,
  totalPages = 1,
  locale = "ar",
  getPageHref,
  onPageChange,
  className = "",
}) {
  if (totalPages <= 1) return null;

  const isArabic = locale === "ar";

  const PreviousIcon = isArabic
    ? ChevronRight
    : ChevronLeft;

  const NextIcon = isArabic
    ? ChevronLeft
    : ChevronRight;

  const pages = getPageNumbers(currentPage, totalPages);

  const baseClass =
    "flex size-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#20AAA6]";

  const inactiveClass =
    "bg-[#D8F7F4] text-[#071F1D] hover:bg-[#A9EAE5]";

  const activeClass =
    "bg-[#071F1D] text-white";

  function renderPage(page, content, label, disabled = false) {
    const active = page === currentPage;

    const classes = [
      baseClass,
      active ? activeClass : inactiveClass,
      disabled ? "pointer-events-none opacity-40" : "",
    ].join(" ");

    if (disabled || active) {
      return (
        <span
          className={classes}
          aria-current={active ? "page" : undefined}
          aria-label={label}
        >
          {content}
        </span>
      );
    }

    if (getPageHref) {
      return (
        <Link
          href={getPageHref(page)}
          scroll={false}
          aria-label={label}
          className={classes}
        >
          {content}
        </Link>
      );
    }

    return (
      <button
        type="button"
        onClick={() => onPageChange?.(page)}
        disabled={!onPageChange}
        aria-label={label}
        className={classes}
      >
        {content}
      </button>
    );
  }

  return (
    <nav
      dir={isArabic ? "rtl" : "ltr"}
      aria-label={
        isArabic ? "التنقل بين الصفحات" : "Pagination"
      }
      className={`flex flex-wrap items-center justify-center gap-2 ${className}`}
    >
      {renderPage(
        currentPage - 1,
        <PreviousIcon size={19} />,
        isArabic ? "الصفحة السابقة" : "Previous page",
        currentPage <= 1
      )}

      {pages.map((page, index) =>
        page === "ellipsis" ? (
          <span
            key={`ellipsis-${index}`}
            aria-hidden="true"
            className="flex size-9 items-center justify-center text-sm text-[#929AAB]"
          >
            ...
          </span>
        ) : (
          <span key={page}>
            {renderPage(
              page,
              page,
              isArabic ? `الصفحة ${page}` : `Page ${page}`
            )}
          </span>
        )
      )}

      {renderPage(
        currentPage + 1,
        <NextIcon size={19} />,
        isArabic ? "الصفحة التالية" : "Next page",
        currentPage >= totalPages
      )}
    </nav>
  );
}
