
"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight, Images } from "lucide-react";

export function PropertyGallery({
  images = [],
  title = "",
  locale = "ar",
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  const galleryImages = images.filter(
    (image) => typeof image === "string" && image.trim()
  );

  const currentIndex = Math.min(
    activeIndex,
    Math.max(galleryImages.length - 1, 0)
  );

  const isArabic = locale === "ar";

  const thumbnailStart =
    Math.floor(currentIndex / 4) * 4;

  const visibleThumbnails = galleryImages.slice(
    thumbnailStart,
    thumbnailStart + 4
  );

  function nextImage() {
    setActiveIndex((index) =>
      (index + 1) % galleryImages.length
    );
  }

  function previousImage() {
    setActiveIndex((index) =>
      (index - 1 + galleryImages.length) %
      galleryImages.length
    );
  }

  if (!galleryImages.length) {
    return (
      <div className="flex aspect-[4/3] items-center justify-center rounded-[22px] bg-[#F1F8F7] text-[#929AAB]">
        <span className="text-sm">
          {isArabic
            ? "لا توجد صور متاحة"
            : "No images available"}
        </span>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div className="group relative overflow-hidden rounded-[22px] bg-[#F1F8F7]">
        <img
          src={galleryImages[currentIndex]}
          alt={`${title} - ${currentIndex + 1}`}
          className="aspect-[16/11] w-full object-cover sm:aspect-[4/3]"
        />

        {/* Image counter */}
        <div className="absolute bottom-4 end-4 flex items-center gap-2 rounded-lg bg-black/55 px-3 py-2 text-xs font-medium text-white">
          <Images size={15} />

          <span>
            {currentIndex + 1}/{galleryImages.length}
          </span>
        </div>

        {galleryImages.length > 1 && (
          <>
            <button
              type="button"
              onClick={previousImage}
              aria-label={
                isArabic ? "الصورة السابقة" : "Previous image"
              }
              className="absolute start-4 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#071F1D] shadow-md transition hover:bg-white"
            >
              {isArabic
                ? <ChevronRight size={20} />
                : <ChevronLeft size={20} />}
            </button>

            <button
              type="button"
              onClick={nextImage}
              aria-label={
                isArabic ? "الصورة التالية" : "Next image"
              }
              className="absolute end-4 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#071F1D] shadow-md transition hover:bg-white"
            >
              {isArabic
                ? <ChevronLeft size={20} />
                : <ChevronRight size={20} />}
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-1.5 sm:gap-3">
        {visibleThumbnails.map((image, index) => {
          const imageIndex = thumbnailStart + index;

          return (
            <button
              key={`${image}-${imageIndex}`}
              type="button"
              onClick={() => setActiveIndex(imageIndex)}
              aria-label={`${title} ${imageIndex + 1}`}
              aria-pressed={currentIndex === imageIndex}
              className={`relative overflow-hidden rounded-xl border-[3px] transition ${currentIndex === imageIndex
                  ? "border-[#20AAA6]"
                  : "border-transparent hover:border-[#BDE8E4]"
                }`}
            >
              <img
                src={image}
                alt=""
                className="aspect-[4/3] w-full object-cover"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
