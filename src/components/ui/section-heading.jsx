
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function SectionHeading({
  title,
  description,
  locale = "ar",
  href,
  actionLabel,
  showAction = true,
  className = "",
}) {
  const isArabic = locale === "ar";
  const Arrow = isArabic ? ArrowLeft : ArrowRight;

  return (
    <div
      className={`mb-6 flex flex-wrap items-start justify-between gap-4 ${className}`}
    >
      <div className="min-w-0">
        <h2 className="text-lg font-bold text-[#071F1D] sm:text-xl">
          {title}
        </h2>

        {description && (
          <p className="mt-2 max-w-2xl text-sm leading-7 text-[#929AAB]">
            {description}
          </p>
        )}
      </div>

      {showAction && href && (
        <Link
          href={href}
          className="group inline-flex min-h-9 shrink-0 items-center gap-2 text-sm font-medium text-[#929AAB] transition-colors hover:text-[#20AAA6]"
        >
          <span>
            {actionLabel ??
              (isArabic ? "عرض الكل" : "View All")}
          </span>

          <Arrow
            size={16}
            className="transition-transform group-hover:-translate-x-0.5 rtl:group-hover:-translate-x-0.5 ltr:group-hover:translate-x-0.5"
          />
        </Link>
      )}
    </div>
  );
}
