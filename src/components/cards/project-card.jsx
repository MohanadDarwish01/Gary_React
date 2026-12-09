
import Image from "next/image";
import Link from "next/link";
import { MapPin, ChevronLeft, ChevronRight } from "lucide-react";

export function ProjectCard({
  project,
  locale = "ar",
  href,
  className = "",
  showButton = true,
}) {
  const isArabic = locale === "ar";
  const Arrow = isArabic ? ChevronLeft : ChevronRight;

  const title =
    project.title?.[locale] ??
    project.name?.[locale] ??
    project.title ??
    project.name ??
    "";

  const location =
    project.location?.[locale] ??
    project.location ??
    "";

  const url =
    href ?? `/${locale}/projects/${project.slug ?? project.id}`;

  return (
    <article
      className={`
        group flex h-full min-w-0 flex-col
        overflow-hidden rounded-[22px]
        border border-gray-200 bg-white p-1
        transition-all duration-300
        hover:-translate-y-1
        hover:border-[#20AAA6]/40
        
        ${className}
      `}
    >
      <Link
        href={url}
        aria-label={title}
        className="relative block aspect-[16/9] overflow-hidden rounded-[18px] rounded-b-[0px] bg-gray-100"
      >
        {project.image && (
          <Image
            src={project.image}
            alt={title}
            fill
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 350px"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
      </Link>

      <div className="flex flex-1 flex-col px-0 pb-0 pt-4">
        <Link href={url}>
          <h3 className="line-clamp-1 px-4 text-sm font-bold text-[#071F1D] transition-colors group-hover:text-[#20AAA6]">
            {title}
          </h3>
        </Link>

        {location && (
          <div className="mt-2 flex px-4  items-center gap-1.5 text-xs text-[#929AAB] mb-4">
            <MapPin size={15} className="shrink-0" />
            <span className="truncate">{location}</span>
          </div>
        )}

        {showButton && (
          <Link
            href={url}
            className="mt-auto flex min-h-10 items-center justify-center gap-2 rounded-lg rounded-b-2xl bg-gradient-to-r from-[#0CC6BA] to-[#23A6A2] px-4 text-sm font-bold text-white transition hover:brightness-95"
          >
            {isArabic ? "عرض التفاصيل" : "View Details"}
            <Arrow size={18} />
          </Link>
        )}
      </div>
    </article>
  );
}
