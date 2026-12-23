"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";

export function LanguageSwitcher({ locale, label }) {
  const pathname = usePathname();

  const next = locale === "ar" ? "en" : "ar";
  const parts = pathname.split("/");

  if (parts[1] === "ar" || parts[1] === "en") {
    parts[1] = next;
  } else {
    parts.splice(1, 0, next);
  }

  return (
    <Link
      href={parts.join("/") || `/${next}`}
      hrefLang={next}
      lang={next}
      aria-label={label}
      className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold hover:bg-surface"
    >
      <Languages size={18} />
      <span>{label}</span>
    </Link>
  );
}