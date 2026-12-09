
import Image from "next/image";
import Link from "next/link";
import { Building2 } from "lucide-react";

export function DeveloperCard({
  developer,
  locale = "ar",
  href,
  className = "",
  size = "md",
}) {
  const name =
    developer.name?.[locale] ??
    developer.name ??
    "";

  const url =
    href ??
    `/${locale}/developers/${developer.slug ?? developer.id}`;

  const sizes = {
    sm: "max-w-[100px]",
    md: "max-w-[130px]",
    lg: "max-w-[165px]",
  };

  return (
    <Link
      href={url}
      aria-label={name}
      className={`
        group flex w-full min-w-0
        flex-col items-center gap-3
        ${sizes[size] ?? sizes.md}
        ${className}
      `}
    >
      <div
        className="
          relative aspect-square w-full
          overflow-hidden rounded-full
          border border-gray-200
          bg-white
          transition-all duration-300
          group-hover:-translate-y-1
          group-hover:border-[#20AAA6]
          group-hover:shadow-lg
        "
      >
        {developer.image ? (
          <Image
            src={developer.image}
            alt={name}
            fill
            sizes="(max-width: 640px) 100px, 165px"
            className="object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center bg-[#E7F7F6] text-[#20AAA6]">
            <Building2 size={36} />
          </div>
        )}
      </div>

      <h3
        className="
          w-full text-center
          text-xs font-semibold
          leading-5 text-[#929AAB]
          transition-colors
          group-hover:text-[#20AAA6]
          sm:text-sm
        "
      >
        {name}
      </h3>
    </Link>
  );
}
