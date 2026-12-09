
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function PromotionCard({
  promotion,
  locale = "ar",
  className = "",
}) {
  const isArabic = locale === "ar";
  const Arrow = isArabic ? ArrowLeft : ArrowRight;

  const content = promotion.content?.[locale] ?? {};

  const themeClasses = {
    teal: "bg-[#20AAA6]",
    orange: "bg-[#F39322]",
    green: "bg-[#268B40]",
  };

  const href = `/${locale}${promotion.href}`;

  return (
    <article
      className={`group relative isolate  w-full overflow-hidden rounded-[20px] ${themeClasses[promotion.theme] ?? themeClasses.teal} ${className}`}
    >
      {/* Background image */}
      {promotion.image && (
        <Image
          src={promotion.image}
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 500px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}

      {/* Subtle gradient for readable text */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-black/20 via-transparent to-transparent rtl:bg-gradient-to-r" />

      {/* Content */}
      <div className="relative z-10 flex h-full flex-col items-start justify-center px-5 py-4 text-start sm:px-6">
        <h3 className="max-w-[85%] text-[clamp(16px,2vw,20px)] font-black leading-[1.4] text-white">
          {content.title}
        </h3>

        {content.description && (
          <p className="mt-1 text-[clamp(11px,1.2vw,12px)] font-bold leading-6 text-white">
            {content.description}
          </p>
        )}

        <Link
          href={href}
          className="mt-3 inline-flex min-h-11 items-center gap-3 rounded-full bg-[#061F1D] py-1.5 ps-5 pe-1.5 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-[#061F1D]"
        >
          <span>{content.button}</span>

          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#E4FAF8] text-[#061F1D]">
            <Arrow size={20} />
          </span>

          
        </Link>
      </div>
    </article>
  );
}
