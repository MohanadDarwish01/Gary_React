
import { ImageGallery } from "@/components/ui/image-gallery";

export function OfferingGallery({
  offering,
  locale = "ar",
}) {
  const title =
    offering.title?.[locale] ??
    offering.title?.ar ??
    "";

  return (
    <ImageGallery
      images={offering.images ?? []}
      locale={locale}
      alt={title}
      priority={false}
      thumbnailCount={4}
    />
  );
}
