
"use client";

import Link from "next/link";
import {
  LayoutGrid,
  Building2,
  House,
  Store,
  Warehouse,
  Building,
} from "lucide-react";

const icons = {
  all: LayoutGrid,
  apartment: Building2,
  duplex: Building,
  villa: House,
  shop: Store,
  commercial: Warehouse,
};

export function CategoryCard({
  category,
  locale = "ar",
  href,
  selected = false,
  onClick,
  className = "",
}) {
  const name =
    category.label?.[locale] ??
    category.name?.[locale] ??
    category.label ??
    category.name ??
    "";

  const Icon = icons[category.icon ?? category.id] ?? LayoutGrid;

  const classes = `
    group flex w-full min-w-0
    flex-col items-center gap-2
    ${className}
  `;

  const content = (
    <>
      <div
        className={`
          flex aspect-square w-full max-w-[110px]
          items-center justify-center
          rounded-[20px]
          transition-all duration-300
          group-hover:-translate-y-1
          group-hover:shadow-md
          ${
            selected
              ? "bg-[#20AAA6] text-white"
              : "bg-[#D5F5F4] text-[#20AAA6] group-hover:bg-[#20AAA6] group-hover:text-white"
          }
        `}
      >
        {category.image ? (
          <img
            src={category.image}
            alt=""
            className="size-9 object-contain"
          />
        ) : (
          <Icon size={34} strokeWidth={1.8} />
        )}
      </div>

      <span
        className={`
          text-center text-xs font-bold
          transition-colors sm:text-sm
          ${
            selected
              ? "text-[#20AAA6]"
              : "text-[#20AAA6]"
          }
        `}
      >
        {name}
      </span>
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        aria-current={selected ? "page" : undefined}
        className={classes}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      disabled={!onClick}
      className={classes}
    >
      {content}
    </button>
  );
}
