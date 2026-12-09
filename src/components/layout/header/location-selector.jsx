
"use client";

import { ChevronDown, MapPin } from "lucide-react";
import { Dropdown } from "@/components/ui/dropdown";
import { locations } from "./header-data";

export function LocationSelector({
  locale,
  value,
  onChange,
}) {
  const selected =
    locations.find((location) => location.id === value) ??
    locations[0];

  return (
    <Dropdown
      menuClassName="w-60"
      trigger={({ open, toggle }) => (
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-haspopup="true"
          className="flex flex-row-reverse items-center gap-2 whitespace-nowrap text-[#142321]"
        >
          <ChevronDown
            size={16}
            className={`text-[#98A3B4] transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />

          <span className="text-base font-semibold">
            {selected[locale]}
          </span>

          <MapPin size={27} className="text-[#1BAAA6]" />
        </button>
      )}
    >
      {({ close }) => (
        <div className="flex flex-col gap-1">
          {locations.map((location) => (
            <button
              key={location.id}
              type="button"
              onClick={() => {
                onChange(location.id);
                close();
              }}
              className={`rounded-xl px-4 py-3 text-start text-sm font-semibold transition-colors hover:bg-[#EAF8F7] ${
                value === location.id
                  ? "bg-[#EAF8F7] text-[#009F9B]"
                  : "text-gray-700"
              }`}
            >
              {location[locale]}
            </button>
          ))}
        </div>
      )}
    </Dropdown>
  );
}
