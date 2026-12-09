
"use client";

import Link from "next/link";
import { ChevronDown, UserRound, Settings } from "lucide-react";
import { Dropdown } from "@/components/ui/dropdown";

export function UserProfile({ locale, user }) {
  const isArabic = locale === "ar";

  return (
    <Dropdown
      menuClassName="w-56"
      trigger={({ open, toggle }) => (
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-haspopup="true"
          className="flex h-[48px] w-[210px] flex-row-reverse items-center justify-between gap-2 rounded-full bg-gradient-to-l from-[#24A6A2] to-[#08BFB9] p-[4px] pe-3 text-white transition-shadow hover:shadow-md"
        >
          <ChevronDown
            size={14}
            className={`shrink-0 transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />

          <div className="flex min-w-0 flex-1 flex-col items-start gap-0.5 text-start">
            <p className="w-full truncate text-[13px] font-bold leading-4">
              {user.name}
            </p>
            <p className="w-full truncate text-[10px] leading-3 text-white/85">
              {user.email}
            </p>
          </div>

          <span className="flex size-[40px] shrink-0 items-center justify-center rounded-full bg-[#E5F8F7] text-[#1CA5A1]">
            <UserRound size={21} />
          </span>
        </button>
      )}
    >
      {({ close }) => (
        <>
          <div className="border-b border-gray-100 px-3 py-2.5">
            <p className="truncate text-sm font-bold text-gray-900">
              {user.name}
            </p>
            <p className="truncate text-xs text-gray-500">
              {user.email}
            </p>
          </div>

          <Link
            href={`/${locale}/profile`}
            onClick={close}
            className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs text-gray-700 transition-colors hover:bg-gray-50"
          >
            <UserRound size={16} />
            {isArabic ? "الملف الشخصي" : "My Profile"}
          </Link>

          <Link
            href={`/${locale}/settings`}
            onClick={close}
            className="flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-xs text-gray-700 transition-colors hover:bg-gray-50"
          >
            <Settings size={16} />
            {isArabic ? "الإعدادات" : "Settings"}
          </Link>
        </>
      )}
    </Dropdown>
  );
}
