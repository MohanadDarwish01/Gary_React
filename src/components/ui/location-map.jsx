
import Image from "next/image";
import { MapPin, ExternalLink } from "lucide-react";

export function LocationMap({
  latitude,
  longitude,
  image,
  title = "Location",
  openLabel = "View on Google Maps",
  className = "",
}) {
  const lat = latitude == null ? NaN : Number(latitude);
  const lng = longitude == null ? NaN : Number(longitude);

  const hasCoordinates =
    Number.isFinite(lat) &&
    Number.isFinite(lng) &&
    lat >= -90 &&
    lat <= 90 &&
    lng >= -180 &&
    lng <= 180;

  const mapUrl = hasCoordinates
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${lat},${lng}`
      )}`
    : null;

  const content = (
    <>
      {image ? (
        <Image
          src={image}
          alt={title}
          fill
          sizes="(max-width: 1024px) 100vw, 450px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-2 bg-[#E8F7F5] text-[#20AAA6]">
          <MapPin size={32} strokeWidth={1.6} />
          <span className="text-sm font-medium">{title}</span>
        </div>
      )}

      {mapUrl && (
        <span className="absolute bottom-3 end-3 inline-flex items-center gap-2 rounded-full bg-white px-3 py-2 text-xs font-semibold text-[#071F1D] shadow-sm">
          <ExternalLink size={14} />
          {openLabel}
        </span>
      )}
    </>
  );

  const classes = `group relative block aspect-[2.5/1] w-full overflow-hidden rounded-[18px] border-[4px] border-white bg-[#E8F7F5] shadow-[0_0_0_1px_#E5E9EC] ${className}`;

  if (mapUrl) {
    return (
      <a
        href={mapUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${openLabel}: ${title}`}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return <div className={classes}>{content}</div>;
}
