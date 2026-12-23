
import Image from "next/image";
import { Building2 } from "lucide-react";

export function InventoryCardLayout({
  image,
  imageAlt = "",
  code,
  badge,
  children,
  action,
  locale = "ar",
  className = "",
}) {
  return (
    <article
      dir={locale === "ar" ? "rtl" : "ltr"}
      className={`flex min-w-0 overflow-hidden rounded-[18px] border border-[#E5E9EC] bg-white p-[4px] transition-all duration-300 hover:border-[#20AAA6]/40 hover:shadow-md ${className}`}
    >
      {/* Property image */}
      <div className="relative aspect-[0.95] w-[39%] shrink-0 overflow-hidden rounded-[15px] bg-[#EAF8F7]">
        {image ? (
          <Image
            src={image}
            alt={imageAlt || code}
            fill
            sizes="(max-width: 640px) 40vw, 160px"
            className="object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-[#20AAA6]">
            <Building2 size={30} />
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex min-w-0 flex-1 flex-col px-2 py-1 sm:px-3">
        <div className="flex items-center justify-between gap-2">
          <h3
            dir="ltr"
            className="truncate text-[12px] font-black text-[#071F1D] sm:text-sm"
          >
            {code}
          </h3>

          {badge}
        </div>

        <div className="min-w-0 flex-1 py-2">
          {children}
        </div>

        {action && <div className="mt-auto">{action}</div>}
      </div>
    </article>
  );
}
