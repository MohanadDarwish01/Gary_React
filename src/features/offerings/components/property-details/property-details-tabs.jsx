
"use client";

import { useRef } from "react";

import { getPropertyDetailsTabs } from "../../config/property-details-tabs";

export function PropertyDetailsTabs({
  type,
  locale = "ar",
  activeTab = "details",
  onTabChange,
}) {
  const tabs = getPropertyDetailsTabs(type);
  const tabRefs = useRef([]);

  const isArabic = locale === "ar";

  function handleKeyDown(event, currentIndex) {
    const supportedKeys = [
      "ArrowRight",
      "ArrowLeft",
      "Home",
      "End",
    ];

    if (!supportedKeys.includes(event.key)) return;
    if (!tabs.length) return;

    event.preventDefault();

    let nextIndex = currentIndex;

    if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = tabs.length - 1;
    } else {
      const forward =
        event.key === (isArabic ? "ArrowLeft" : "ArrowRight");

      nextIndex = forward
        ? (currentIndex + 1) % tabs.length
        : (currentIndex - 1 + tabs.length) % tabs.length;
    }

    onTabChange?.(tabs[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  }

  return (
    <div
      role="tablist"
      dir={locale === "ar" ? "rtl" : "ltr"}
      className="flex w-full gap-1 overflow-x-auto overscroll-x-contain border-b border-[#E4E8E8] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {tabs.map((tab, index) => {
        const active = activeTab === tab.id;

        return (
          <button
            key={tab.id}
            ref={(element) => {
              tabRefs.current[index] = element;
            }}
            type="button"
            role="tab"
            id={`property-tab-${tab.id}`}
            aria-controls={`property-panel-${tab.id}`}
            aria-selected={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onTabChange?.(tab.id)}
            onKeyDown={(event) =>
              handleKeyDown(event, index)
            }
            className={[
              "relative min-h-12 shrink-0 whitespace-nowrap px-4 py-3 text-sm font-semibold transition-colors sm:flex-1",
              active
                ? "text-[#20AAA6]"
                : "text-[#929AAB] hover:text-[#071F1D]",
            ].join(" ")}
          >
            {tab.label[locale] ?? tab.label.ar}

            {active && (
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[2px] bg-[#20AAA6]"
              />
            )}
          </button>
        );
      })}
    </div>
  );
}
