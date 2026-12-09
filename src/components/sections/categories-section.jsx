
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { CategoryCard } from "@/components/cards/category-card";
import { categories as defaultCategories } from "@/data/categories";

export function CategoriesSection({
  locale = "ar",
  categories = defaultCategories,
  selectedCategory = "all",
  className = "",
}) {
  const isArabic = locale === "ar";
  const MoreArrow = isArabic ? ArrowLeft : ArrowRight;

  return (
    <section
      aria-label={isArabic ? "الفئات" : "Categories"}
      className={`w-full rounded-[22px] bg-white px-3 py-4 shadow-[0_3px_20px_rgba(0,0,0,0.1)] sm:px-4 mb-3 ${className}`}
    >
      <h2 className="mb-4 text-base font-black text-[#071F1D]">
        {isArabic ? "الفئات" : "Categories"}
      </h2>

      <div className="grid grid-cols-4 gap-x-2 gap-y-3">
        {categories.map((category) => (
          <CategoryCard
            key={category.id}
            category={category}
            locale={locale}
            selected={selectedCategory === category.id}
            href={
              category.id === "all"
                ? `/${locale}/units`
                : `/${locale}/units?category=${category.id}`
            }
            className="[&>div]:!max-w-[75px] [&>div]:!rounded-[14px] [&>div>svg]:!size-6 [&>span]:!text-[11px] [&>span]:!leading-4"
          />
        ))}

        <Link
          href={`/${locale}/units`}
          className="group flex min-w-0 flex-col items-center justify-center gap-1.5"
        >
          <div className="flex aspect-square w-full max-w-[75px] items-center justify-center">
            <span className="flex size-8 items-center justify-center rounded-full bg-[#20AAA6] text-white transition-transform group-hover:scale-110">
              <MoreArrow size={17} />
            </span>
          </div>

          <span className="text-center text-[11px] font-semibold text-[#20AAA6]">
            {isArabic ? "المزيد" : "More"}
          </span>
        </Link>
      </div>
    </section>
  );
}
