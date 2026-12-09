
"use client";

import {
  Children,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function Carousel({
  children,
  locale = "ar",
  mobileItems = 1.15,
  tabletItems = 2,
  desktopItems = 3,
  gap = 16,
  showArrows = true,
  className = "",
  ariaLabel,
}) {
  const scrollRef = useRef(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const isArabic = locale === "ar";
  const items = Children.toArray(children);

  const updateArrows = useCallback(() => {
    const container = scrollRef.current;
    if (!container) return;

    const maxScroll =
      container.scrollWidth - container.clientWidth;

    if (maxScroll <= 2) {
      setCanPrev(false);
      setCanNext(false);
      return;
    }

    // Works for RTL as well as LTR using physical positions.
    const first = container.firstElementChild;
    const last = container.lastElementChild;

    if (!first || !last) return;

    const containerRect = container.getBoundingClientRect();
    const firstRect = first.getBoundingClientRect();
    const lastRect = last.getBoundingClientRect();

    if (isArabic) {
      setCanPrev(
        firstRect.right > containerRect.right + 2
      );
      setCanNext(
        lastRect.left < containerRect.left - 2
      );
    } else {
      setCanPrev(
        firstRect.left < containerRect.left - 2
      );
      setCanNext(
        lastRect.right > containerRect.right + 2
      );
    }
  }, [isArabic]);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    const observer = new ResizeObserver(updateArrows);
    observer.observe(container);

    Array.from(container.children).forEach((item) => {
      observer.observe(item);
    });

    container.addEventListener("scroll", updateArrows, {
      passive: true,
    });

    updateArrows();

    return () => {
      observer.disconnect();
      container.removeEventListener("scroll", updateArrows);
    };
  }, [updateArrows, items.length]);

  function scroll(direction) {
    const container = scrollRef.current;
    if (!container) return;

    const item = container.firstElementChild;
    if (!item) return;

    const distance = item.getBoundingClientRect().width + gap;
    const sign = isArabic ? -1 : 1;

    container.scrollBy({
      left: distance * direction * sign,
      behavior: "smooth",
    });
  }

  const PreviousIcon = isArabic
    ? ChevronRight
    : ChevronLeft;

  const NextIcon = isArabic
    ? ChevronLeft
    : ChevronRight;

  return (
    <div
      dir={isArabic ? "rtl" : "ltr"}
      className={`relative min-w-0 ${className}`}
    >
      <div
        ref={scrollRef}
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel ?? (isArabic ? "معرض العناصر" : "Items carousel")}
        tabIndex={0}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain scroll-smooth py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{
          gap: `${gap}px`,
          "--carousel-mobile": mobileItems,
          "--carousel-tablet": tabletItems,
          "--carousel-desktop": desktopItems,
          "--carousel-gap": `${gap}px`,
        }}
      >
        {items.map((child, index) => (
          <div
            key={child.key ?? index}
            className="min-w-0 shrink-0 snap-start basis-[calc((100%-(var(--carousel-mobile)-1)*var(--carousel-gap))/var(--carousel-mobile))] md:basis-[calc((100%-(var(--carousel-tablet)-1)*var(--carousel-gap))/var(--carousel-tablet))] xl:basis-[calc((100%-(var(--carousel-desktop)-1)*var(--carousel-gap))/var(--carousel-desktop))]"
          >
            {child}
          </div>
        ))}
      </div>

      {showArrows && items.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => scroll(-1)}
            disabled={!canPrev}
            aria-label={
              isArabic ? "السابق" : "Previous"
            }
            className="absolute start-0 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#929AAB] shadow-lg transition hover:text-[#20AAA6] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <PreviousIcon size={23} />
          </button>

          <button
            type="button"
            onClick={() => scroll(1)}
            disabled={!canNext}
            aria-label={
              isArabic ? "التالي" : "Next"
            }
            className="absolute end-0 top-1/2 z-10 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#929AAB] shadow-lg transition hover:text-[#20AAA6] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <NextIcon size={23} />
          </button>
        </>
      )}
    </div>
  );
}
