
"use client";

import { useState } from "react";
import { Play, Video, ExternalLink } from "lucide-react";

function getVideoKind(url) {
  if (!url || typeof url !== "string") return null;

  try {
    const parsed = new URL(
      url,
      "http://localhost"
    );

    const validProtocol =
      parsed.protocol === "http:" ||
      parsed.protocol === "https:";

    if (!validProtocol) return null;

    if (
      !url.startsWith("/") &&
      parsed.origin === "http://localhost"
    ) {
      return null;
    }

    if (/\.(mp4|webm|ogg)$/i.test(parsed.pathname)) {
      return "direct";
    }

    return "external";
  } catch {
    return null;
  }
}

export function PropertyTour({
  videoUrl,
  poster = null,
  locale = "ar",
}) {
  const [playing, setPlaying] = useState(false);
  const isArabic = locale === "ar";

  const kind = getVideoKind(videoUrl);

  if (!kind) return null;

  const title = isArabic
    ? "جولة داخل العقار"
    : "Property Tour";

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-xl bg-[#EAF8F6] text-[#20AAA6]">
          <Video size={22} />
        </div>

        <h2 className="text-xl font-black text-[#071F1D]">
          {title}
        </h2>
      </div>

      {kind === "direct" && (
        <div className="overflow-hidden rounded-[22px] bg-[#071F1D]">
          {playing ? (
            <video
              controls
              autoPlay
              playsInline
              poster={poster || undefined}
              className="aspect-video w-full"
              src={videoUrl}
            >
              {isArabic
                ? "المتصفح لا يدعم تشغيل الفيديو."
                : "Your browser does not support video."}
            </video>
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="relative flex aspect-video w-full items-center justify-center bg-[#122D2A]"
              aria-label={title}
            >
              {poster && (
                <img
                  src={poster}
                  alt=""
                  className="absolute inset-0 size-full object-cover"
                />
              )}

              <span className="relative z-10 flex size-16 items-center justify-center rounded-full bg-[#20AAA6] text-white shadow-xl transition hover:scale-105">
                <Play size={26} fill="currentColor" />
              </span>
            </button>
          )}
        </div>
      )}

      {kind === "external" && (
        <a
          href={videoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-between gap-3 rounded-2xl border border-[#E7EEEC] bg-[#F8FCFB] px-5 py-5 text-sm font-semibold text-[#20AAA6] transition hover:bg-[#EAF8F6]"
        >
          <span>
            {isArabic
              ? "مشاهدة الجولة العقارية"
              : "Watch Property Tour"}
          </span>

          <ExternalLink size={19} />
        </a>
      )}
    </section>
  );
}
