
"use client";

import { Bell } from "lucide-react";

export function NotificationButton({
  count = 0,
  onClick,
  locale = "ar",
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={!onClick}
      aria-label={
        locale === "ar" ? "الإشعارات" : "Notifications"
      }
      className="relative flex size-[42px] shrink-0 items-center justify-center rounded-full bg-[#ECF8F7] text-[#16A8A4] transition-colors enabled:hover:bg-[#D9F2F0] disabled:cursor-default"
    >
      <Bell size={25} strokeWidth={2} />

      {count > 0 && (
        <span className="absolute end-1 top-0 flex min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white">
          {count > 99 ? "99+" : count}
        </span>
      )}
    </button>
  );
}
