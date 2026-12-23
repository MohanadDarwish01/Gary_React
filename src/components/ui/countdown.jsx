
"use client";

import { useEffect, useState } from "react";
import { Clock3 } from "lucide-react";

function calculateRemaining(deadline) {
  const end = new Date(deadline).getTime();

  if (!Number.isFinite(end)) return null;

  const difference = Math.max(0, end - Date.now());
  const totalSeconds = Math.floor(difference / 1000);

  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    expired: difference <= 0,
  };
}

export function Countdown({
  deadline,
  locale = "ar",
  title,
  expiredLabel,
  unavailableLabel,
  className = "",
  children,
}) {
  const isArabic = locale === "ar";
  const [remaining, setRemaining] = useState(null);

  useEffect(() => {
    if (!deadline) return;

    const update = () => {
      setRemaining(calculateRemaining(deadline));
    };

    update();

    const interval = window.setInterval(update, 1000);

    return () => window.clearInterval(interval);
  }, [deadline]);

  const labels = isArabic
    ? ["يوم", "ساعة", "دقيقة", "ثانية"]
    : ["Days", "Hours", "Minutes", "Seconds"];

  const displayTitle =
    title ??
    (isArabic
      ? "ينتهي الطرح خلال"
      : "Offering Ends In");

  const displayExpired =
    expiredLabel ??
    (isArabic ? "انتهى الطرح" : "Offering Ended");

  const displayUnavailable =
    unavailableLabel ??
    (isArabic
      ? "موعد انتهاء الطرح غير محدد"
      : "Offering deadline not available");

  const values = remaining
    ? [
        remaining.days,
        remaining.hours,
        remaining.minutes,
        remaining.seconds,
      ]
    : null;

  return (
    <section
      className={`rounded-[20px] border border-[#F7DEC1] bg-[#FFF7ED] p-4 shadow-sm sm:p-5 ${className}`}
      aria-label={displayTitle}
    >
      <div className="mb-4 flex items-center gap-2 text-[#A76720]">
        <Clock3 size={19} />

        <h3 className="text-sm font-bold text-[#38291F]">
          {displayTitle}
        </h3>
      </div>

      {!deadline || (!remaining && deadline) ? (
        <p
          role="status"
          className="rounded-xl bg-[#FFEAD4] px-4 py-5 text-center text-sm text-[#8C683E]"
        >
          {!deadline
            ? displayUnavailable
            : isArabic
              ? "جاري حساب الوقت المتبقي..."
              : "Calculating remaining time..."}
        </p>
      ) : remaining.expired ? (
        <p
          role="status"
          className="rounded-xl bg-[#FFEAD4] px-4 py-5 text-center font-bold text-[#A76720]"
        >
          {displayExpired}
        </p>
      ) : (
        <div
          aria-label={displayTitle}
          className="grid grid-cols-4 gap-2"
        >
          {values.map((value, index) => (
            <div
              key={labels[index]}
              className="flex min-w-0 flex-col items-center justify-center rounded-xl bg-[#FFEBD5] px-1 py-3 text-center"
            >
              <strong className="text-xl font-black tabular-nums text-[#38291F] sm:text-2xl">
                {String(value).padStart(2, "0")}
              </strong>

              <span className="mt-1 text-[10px] text-[#C18842] sm:text-xs">
                {labels[index]}
              </span>
            </div>
          ))}
        </div>
      )}

      {children && <div className="mt-5">{children}</div>}
    </section>
  );
}
