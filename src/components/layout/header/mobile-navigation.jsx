
"use client";

import { useEffect, useState } from "react";
import { Menu, X, UserRound } from "lucide-react";
import { usePathname } from "next/navigation";
import { HeaderNavigation } from "./header-navigation";
import { LocationSelector } from "./location-selector";
import { LanguageSwitcher } from "../language-switcher";

export function MobileNavigation({
  locale,
  dictionary,
  user,
  location,
  onLocationChange,
}) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <div className="2xl:hidden">
      <div className="flex items-center gap-2">
        <LanguageSwitcher
          locale={locale}
          label={dictionary.actions.language}
        />

        <button
          type="button"
          onClick={() => setOpen((previous) => !previous)}
          aria-expanded={open}
          aria-controls="jary-mobile-navigation"
          aria-label={
            open ? dictionary.actions.close : dictionary.actions.menu
          }
          className="flex size-11 items-center justify-center rounded-xl bg-[#EAF8F7] text-[#009F9B]"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div
          id="jary-mobile-navigation"
          className="absolute inset-x-0 top-full max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-gray-100 bg-white px-5 py-5 shadow-xl"
        >
          <HeaderNavigation
            locale={locale}
            dictionary={dictionary}
            mobile
            onNavigate={() => setOpen(false)}
          />

          <div className="mt-4 border-t border-gray-100 pt-4">
            <div className="px-4 py-3">
              <LocationSelector
                locale={locale}
                value={location}
                onChange={onLocationChange}
              />
            </div>

            {user && (
              <div className="flex items-center gap-3 px-4 py-3">
                <UserRound
                  size={22}
                  className="text-[#009F9B]"
                />

                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-gray-900">
                    {user.name}
                  </p>

                  <p className="truncate text-xs text-gray-500">
                    {user.email}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
