
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  navigationLinks,
  isActiveRoute,
} from "./header-data";

export function HeaderNavigation({
  locale,
  dictionary,
  mobile = false,
  onNavigate,
}) {
  const pathname = usePathname();

  return (
    <nav
      aria-label={
        mobile ? "Mobile navigation" : "Main navigation"
      }
      className={
        mobile
          ? "flex flex-col gap-1"
          : "flex h-full items-center gap-6"
      }
    >
      {navigationLinks.map(({ key, href }) => {
        const active = isActiveRoute(pathname, locale, href);

        return (
          <Link
            key={key}
            href={`/${locale}${href}`}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={
              mobile
                ? `rounded-xl px-4 py-3 text-sm ${
                    active
                      ? "bg-[#EAF8F7] text-[#009F9B]"
                      : "text-gray-600 hover:bg-gray-50"
                  }`
                : `relative flex h-full shrink-0 items-center text-base transition-colors ${
                    active
                      ? "text-[#182724]"
                      : "text-[#959CAC] hover:text-[#009F9B]"
                  }`
            }
          >
            {dictionary.nav[key]}

            {!mobile && active && (
              <span className="absolute bottom-3 left-1/2 h-[5px] w-11 -translate-x-1/2 rounded-full bg-[#20AAA7]" />
            )}
          </Link>
        );
      })}
    </nav>
  );
}
