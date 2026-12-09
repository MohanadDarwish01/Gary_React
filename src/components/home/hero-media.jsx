
import Image from "next/image";
import { Play } from "lucide-react";

export function HeroMedia({ locale = "ar", videoUrl }) {
  const isArabic = locale === "ar";

  return (
     <div className="relative h-full w-full overflow-hidden">

      {/* City image */}
      <Image
        src="/assets/images/home/hero-city.png"
        alt="Modern real estate developments"
        fill
        priority
        sizes="(max-width: 1024px) 100vw, 55vw"
        className={`object-contain ${
          isArabic ? "object-left-top" : "object-left-top -scale-x-100"
        }`}
      />

      {/* Play video */}
      {videoUrl && (
        <a
          href={videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={
            isArabic
              ? "شاهد الفيديو التعريفي لجاري"
              : "Watch JARY introduction video"
          }
          className="absolute bottom-[15%] end-6 z-20 flex size-24 items-center justify-center rounded-full bg-white/70 shadow-lg backdrop-blur-md transition-transform hover:scale-105 sm:size-28"
        >
          <span className="flex size-12 items-center justify-center rounded-full bg-[#071F1D] text-white">
            <Play size={20} fill="currentColor" />
          </span>
        </a>
      )}
    </div>
  );
}
