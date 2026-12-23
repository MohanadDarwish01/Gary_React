
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  Images,
  X,
} from "lucide-react";

export function ImageGallery({
  images = [],
  locale = "ar",
  alt = "",
  className = "",
  priority = false,
  thumbnailCount = 4,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  const isArabic = locale === "ar";

  const validImages = images
    .map((image) =>
      typeof image === "string"
        ? { src: image, alt }
        : image
    )
    .filter((image) => image?.src);

  const total = validImages.length;
  const currentIndex = Math.min(activeIndex, Math.max(total - 1, 0));
  const currentImage = validImages[currentIndex];

  const remaining = Math.max(total - thumbnailCount, 0);

  function next() {
    if (!total) return;
    setActiveIndex((index) => (index + 1) % total);
  }

  function previous() {
    if (!total) return;
    setActiveIndex((index) => (index - 1 + total) % total);
  }

  useEffect(() => {
    if (!fullscreen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event) {
      if (event.key === "Escape") setFullscreen(false);

      if (event.key === "ArrowRight") {
        setActiveIndex((index) => (index + 1) % total);
      }

      if (event.key === "ArrowLeft") {
        setActiveIndex((index) => (index - 1 + total) % total);
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [fullscreen, total]);

  if (!total) {
    return (
      <div className="flex aspect-[1.5] items-center justify-center rounded-[24px] bg-[#E8F9F7] text-[#20AAA6]">
        <Images size={48} />
      </div>
    );
  }

  return (
    <>
      <div
        dir={isArabic ? "rtl" : "ltr"}
        className={`relative w-full min-w-0 ${className}`}
      >
        {/* Main gallery */}
        <div className="relative aspect-[1.45] overflow-hidden rounded-[24px] bg-[#EDF3F3]">
          <Image
            src={currentImage.src}
            alt={currentImage.alt || alt}
            fill
            priority={priority && activeIndex === 0}
            loading={priority && activeIndex === 0 ? undefined : "lazy"}
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover"
          />

          {/* Open fullscreen */}
          <button
            type="button"
            onClick={() => setFullscreen(true)}
            aria-label={
              isArabic ? "عرض معرض الصور" : "Open image gallery"
            }
            className="absolute bottom-4 start-4 flex size-10 items-center justify-center rounded-full bg-white/90 text-[#071F1D] shadow-md transition hover:bg-white"
          >
            <Images size={19} />
          </button>

          {/* Thumbnail strip */}
          {total > 1 && (
            <div className="absolute end-3 top-1/2 flex w-[76px] -translate-y-1/2 flex-col gap-2 sm:end-4 sm:w-[88px]">
              {validImages.slice(0, thumbnailCount).map((image, index) => {
                const isLast = index === thumbnailCount - 1;
                const showRemaining = isLast && remaining > 0;

                return (
                  <button
                    key={`${image.src}-${index}`}
                    type="button"
                    onClick={() => {
                      if (showRemaining) {
                        setFullscreen(true);
                      } else {
                        setActiveIndex(index);
                      }
                    }}
                    aria-label={
                      showRemaining
                        ? isArabic
                          ? `عرض ${remaining} صور إضافية`
                          : `View ${remaining} more images`
                        : isArabic
                          ? `عرض الصورة ${index + 1}`
                          : `View image ${index + 1}`
                    }
                    className={`relative aspect-[1.35] overflow-hidden rounded-xl border-[3px] bg-white transition ${currentIndex === index
                        ? "border-[#20AAA6]"
                        : "border-white/90 hover:border-[#20AAA6]/70"
                      }`}
                  >
                    <Image
                      src={image.src}
                      alt=""
                      fill
                      sizes="90px"
                      className="object-cover"
                    />

                    {showRemaining && (
                      <span className="absolute inset-0 flex items-center justify-center bg-[#071F1D]/70 text-sm font-bold text-white">
                        +{remaining}
                        <Images size={14} className="ms-1" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Gallery indicators */}
        {total > 1 && (
          <div className="mt-3 flex items-center justify-center gap-1">
            {validImages.slice(0, Math.min(total, 6)).map((_, index) => (
              <button
                key={index}
                type="button"
                aria-label={
                  isArabic
                    ? `الانتقال للصورة ${index + 1}`
                    : `Go to image ${index + 1}`
                }
                onClick={() => setActiveIndex(index)}
                className={`h-1.5 w-12 rounded-full transition-colors ${currentIndex === index
                    ? "bg-[#20AAA6]"
                    : "bg-[#D9DDDF]"
                  }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen gallery */}
      {fullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={
            isArabic ? "معرض صور المشروع" : "Property Image Gallery"
          }
          dir={isArabic ? "rtl" : "ltr"}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-[#061F1D]/95 p-4"
        >
          <button
            type="button"
            onClick={() => setFullscreen(false)}
            aria-label={isArabic ? "إغلاق المعرض" : "Close gallery"}
            className="absolute end-5 top-5 z-20 flex size-11 items-center justify-center rounded-full bg-white text-[#071F1D]"
          >
            <X size={22} />
          </button>

          {/* Previous */}
          <button
            type="button"
            onClick={previous}
            aria-label={isArabic ? "الصورة السابقة" : "Previous image"}
            className="absolute start-4 z-20 flex size-11 items-center justify-center rounded-full bg-white/90 text-[#071F1D] sm:start-8"
          >
            {isArabic ? (
              <ChevronRight size={24} />
            ) : (
              <ChevronLeft size={24} />
            )}
          </button>

          {/* Fullscreen image */}
          <div className="relative h-[75vh] w-full max-w-[1200px]">
            <Image
              src={currentImage.src}
              alt={currentImage.alt || alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          {/* Next */}
          <button
            type="button"
            onClick={next}
            aria-label={isArabic ? "الصورة التالية" : "Next image"}
            className="absolute end-4 z-20 flex size-11 items-center justify-center rounded-full bg-white/90 text-[#071F1D] sm:end-8"
          >
            {isArabic ? (
              <ChevronLeft size={24} />
            ) : (
              <ChevronRight size={24} />
            )}
          </button>

          {/* Counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full bg-white/15 px-5 py-2 text-sm text-white">
            {currentIndex + 1} / {total}
          </div>
        </div>
      )}
    </>
  );
}
