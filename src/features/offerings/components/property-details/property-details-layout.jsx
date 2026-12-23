
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ChevronLeft,
  ChevronRight,
  Images,
  MapPin,
  Maximize2,
  Layers3,
  Building2,
  Hash,
  CalendarDays,
  BedDouble,
  Bath,
} from "lucide-react";

import { PropertyDetailsTabs } from "./property-details-tabs";
import { PropertyPriceSummary } from "./property-price-summary";
import { PropertyDeveloper } from "./property-developer";
import { PropertyFeatures } from "./property-features";
import { PropertyTour } from "./property-tour";
import { PropertyContractTerms } from "./property-contract-terms";

import { OfferingLocation } from "../details/offering-location";
import { UnitPaymentPlan } from "../unit-details/unit-payment-plan";
import { InvestmentInformation } from "../investment-details/investment-information";

function localized(value, locale) {
  if (typeof value === "string") return value;
  return value?.[locale] ?? value?.ar ?? "";
}

function formatPrice(value) {
  if (value == null || !Number.isFinite(Number(value))) {
    return "—";
  }

  return new Intl.NumberFormat("en-EG", {
    maximumFractionDigits: 0,
  }).format(Number(value));
}

function formatDelivery(value, locale) {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  return new Intl.DateTimeFormat(
    locale === "ar" ? "ar-EG" : "en-US",
    {
      month: "long",
      year: "numeric",
    }
  ).format(date);
}

// --------------------------------------------------
// Breadcrumb
// --------------------------------------------------

function PropertyBreadcrumb({
  offering,
  locale,
  isInvestment,
}) {
  const isArabic = locale === "ar";

  const links = [
    {
      label: isArabic ? "الرئيسية" : "Home",
      href: `/${locale}`,
    },
    {
      label: isArabic ? "الطروحات" : "Offerings",
      href: `/${locale}/offerings`,
    },
    {
      label: isArabic ? "تفاصيل الطرح" : "Offering Details",
      href: `/${locale}/offerings/${encodeURIComponent(
        offering.slug
      )}`,
    },
  ];

  const Arrow = isArabic ? ChevronLeft : ChevronRight;

  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#B98E41]"
    >
      {links.map((link) => (
        <span
          key={link.href}
          className="inline-flex items-center gap-1.5"
        >
          <Link
            href={link.href}
            className="transition hover:text-[#20AAA6]"
          >
            {link.label}
          </Link>

          <Arrow size={13} />
        </span>
      ))}

      <span className="font-semibold text-[#6A7673]">
        {isArabic
          ? isInvestment
            ? "تفاصيل الاستثمار"
            : "تفاصيل الوحدة"
          : isInvestment
            ? "Investment Details"
            : "Unit Details"}
      </span>
    </nav>
  );
}

// --------------------------------------------------
// Gallery: main image + separate thumbnail strip
// --------------------------------------------------

function MainPropertyImage({
  images,
  activeIndex,
  onChange,
  title,
  locale,
}) {
  const isArabic = locale === "ar";
  const image = images[activeIndex];

  function move(direction) {
    onChange(
      (activeIndex + direction + images.length) %
      images.length
    );
  }

  return (
    <div className="group relative aspect-[1.43] w-full overflow-hidden rounded-[22px] bg-[#EAF7F5] sm:aspect-[1.52] lg:aspect-[1.43]">
      {image ? (
        <Image
          key={image}
          src={image}
          alt={title}
          fill
          sizes="(max-width: 1023px) 100vw, 38vw"
          className="object-cover"
        />
      ) : (
        <div className="flex h-full items-center justify-center text-sm text-[#8CA09C]">
          {isArabic
            ? "لا توجد صورة متاحة"
            : "No image available"}
        </div>
      )}

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label={
              isArabic ? "الصورة السابقة" : "Previous image"
            }
            className="absolute start-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#123A35] opacity-0 shadow transition hover:bg-white group-hover:opacity-100 focus-visible:opacity-100"
          >
            {isArabic ? (
              <ChevronRight size={19} />
            ) : (
              <ChevronLeft size={19} />
            )}
          </button>

          <button
            type="button"
            onClick={() => move(1)}
            aria-label={
              isArabic ? "الصورة التالية" : "Next image"
            }
            className="absolute end-3 top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#123A35] opacity-0 shadow transition hover:bg-white group-hover:opacity-100 focus-visible:opacity-100"
          >
            {isArabic ? (
              <ChevronLeft size={19} />
            ) : (
              <ChevronRight size={19} />
            )}
          </button>

          <div className="absolute bottom-3 end-3 flex items-center gap-1.5 rounded-md bg-black/55 px-2.5 py-1.5 text-xs text-white">
            <Images size={14} />
            <span dir="ltr">
              {activeIndex + 1}/{images.length}
            </span>
          </div>
        </>
      )}
    </div>
  );
}

function PropertyThumbnails({
  images,
  activeIndex,
  onChange,
  title,
}) {
  if (!images.length) return null;

  const start = Math.floor(activeIndex / 4) * 4;
  const visible = images.slice(start, start + 4);

  return (
    <div className="mx-auto flex w-fit max-w-full items-center gap-1.5 rounded-lg bg-white p-1.5 shadow-[0_2px_8px_rgba(0,0,0,0.06)] sm:gap-2">
      {visible.map((image, index) => {
        const imageIndex = start + index;
        const active = imageIndex === activeIndex;

        return (
          <button
            type="button"
            key={`${image}-${imageIndex}`}
            onClick={() => onChange(imageIndex)}
            aria-label={`${title} ${imageIndex + 1}`}
            aria-pressed={active}
            className={`relative aspect-[1.35] w-[65px] shrink-0 overflow-hidden rounded-[5px] border-2 transition sm:w-[85px] lg:w-[92px] ${active
              ? "border-[#20AAA6]"
              : "border-transparent hover:border-[#20AAA6]/50"
              }`}
          >
            <Image
              src={image}
              alt=""
              fill
              sizes="100px"
              className="object-cover"
            />
          </button>
        );
      })}
    </div>
  );
}

// --------------------------------------------------
// Compact information strip
// --------------------------------------------------

function CompactInfo({ item, locale }) {
  const ar = locale === "ar";

  const fields = [
    {
      key: "floor",
      icon: Layers3,
      label: ar ? "الدور" : "Floor",
      value: item.floor,
    },
    {
      key: "code",
      icon: Hash,
      label: ar ? "كود الوحدة" : "Unit Code",
      value: item.code,
    },
    {
      key: "building",
      icon: Building2,
      label: ar ? "المبنى" : "Building",
      value: item.buildingId,
    },
    {
      key: "delivery",
      icon: CalendarDays,
      label: ar ? "موعد التسليم" : "Delivery",
      value: formatDelivery(item.deliveryDate, locale),
    },
  ].filter(
    (field) =>
      field.value !== null &&
      field.value !== undefined &&
      field.value !== ""
  );

  return (
    <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
      {fields.map((field) => {
        const Icon = field.icon;

        return (
          <div
            key={field.key}
            className="flex min-w-0 items-center gap-1.5 rounded-md bg-[#EAF9F7] px-2 py-2"
          >
            <span className="flex size-7 shrink-0 items-center justify-center rounded bg-[#DDF7F3] text-[#20AAA6]">
              <Icon size={15} strokeWidth={1.7} />
            </span>

            <div className="min-w-0">
              <p className="text-[9px] leading-4 text-[#94A29F]">
                {field.label}
              </p>

              <p className="break-words text-[10px] font-bold leading-4 text-[#239F99]">
                {field.value}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

// --------------------------------------------------
// Details heading
// --------------------------------------------------

function PropertyHeading({
  offering,
  item,
  title,
  locale,
  isInvestment,
}) {
  const ar = locale === "ar";

  const available =
    offering.status === "open" &&
    offering.canReserve === true &&
    (isInvestment
      ? Number(item.availableShares) > 0
      : item.isAvailable === true);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h1 className="min-w-0 flex-1 text-lg font-black leading-relaxed text-[#071F1D] sm:text-xl">
          {title}
        </h1>

        <span
          className={`shrink-0 rounded-lg px-2.5 py-1.5 text-[10px] font-bold ${available
            ? "bg-[#58B432] text-white"
            : "bg-[#EFF2F1] text-[#77817F]"
            }`}
        >
          {available
            ? isInvestment
              ? ar
                ? `متاح ${item.availableShares} حصة`
                : `${item.availableShares} shares`
              : ar
                ? "متاح حالياً"
                : "Available"
            : ar
              ? "غير متاح"
              : "Unavailable"}
        </span>
      </div>

      {item.price != null && (
        <div className="flex items-baseline gap-1.5">
          <span
            dir="ltr"
            className="text-[10px] font-medium text-[#63716D]"
          >
            {offering.currency ?? "EGP"}
          </span>

          <strong
            dir="ltr"
            className="text-2xl font-black tracking-tight text-[#20AAA6]"
          >
            {formatPrice(item.price)}
          </strong>
        </div>
      )}

      {offering.location?.name && (
        <div className="flex items-center gap-1.5 text-xs text-[#20AAA6]">
          <MapPin size={16} />
          {localized(offering.location.name, locale)}
        </div>
      )}

      {item.area != null && (
        <div className="flex items-center gap-1.5 text-xs text-[#20AAA6]">
          <Maximize2 size={16} />
          <span>
            {item.area} {ar ? "م²" : "m²"}
          </span>
        </div>
      )}
    </div>
  );
}

// --------------------------------------------------
// Facilities
// --------------------------------------------------

function PropertyFacilities({ item, locale }) {
  const ar = locale === "ar";

  if (item.bedrooms == null && item.bathrooms == null) {
    return null;
  }

  return (
    <section className="space-y-2.5">
      <h2 className="text-xs font-medium text-[#919B99]">
        {ar ? "المرافق" : "Facilities"}
      </h2>

      <div className="flex min-h-12 flex-wrap items-center gap-5 rounded-xl border border-[#E0E6E4] px-4 py-2.5">
        {item.bedrooms != null && (
          <span className="flex items-center gap-2 text-xs font-semibold text-[#20AAA6]">
            <span className="rounded-md bg-[#E6F8F5] p-1.5">
              <BedDouble size={17} />
            </span>
            {item.bedrooms} {ar ? "غرف" : "Bedrooms"}
          </span>
        )}

        {item.bathrooms != null && (
          <span className="flex items-center gap-2 text-xs font-semibold text-[#20AAA6]">
            <span className="rounded-md bg-[#E6F8F5] p-1.5">
              <Bath size={17} />
            </span>
            {item.bathrooms} {ar ? "حمام" : "Bathrooms"}
          </span>
        )}
      </div>
    </section>
  );
}

// --------------------------------------------------
// Main layout
// --------------------------------------------------

export function PropertyDetailsLayout({
  offering,
  item,
  type,
  locale = "ar",
}) {
  const [activeTab, setActiveTab] = useState("details");
  const [selectedImage, setSelectedImage] = useState(0);

  const ar = locale === "ar";
  const isInvestment = type === "investment";

  const title =
    localized(item.title, locale) ||
    localized(offering.title, locale);

  const images = [
    item.image,
    ...(item.images ?? []),
    ...(offering.images ?? []),
  ].filter(
    (image, index, array) =>
      typeof image === "string" &&
      image.trim() &&
      array.indexOf(image) === index
  );

  const activeIndex = Math.min(
    selectedImage,
    Math.max(images.length - 1, 0)
  );

  const bannerImage =
    images[1] ?? images[0] ?? null;

  const description = localized(item.description, locale);

  return (
    <main
      dir={ar ? "rtl" : "ltr"}
      className="relative mt-18 min-h-screen w-full overflow-hidden bg-white pb-20"
    >
      {/* Header decorative background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 hidden h-[285px] w-full overflow-hidden lg:block"
      >
        {/* Background image — left in Arabic */}
        <div
          className={`absolute top-0 h-full w-[100%] overflow-hidden ${ar
              ? "left-0 rounded-br-[80px]"
              : "right-0 rounded-bl-[80px]"
            }`}
        >
          <Image
            src="/assets/images/footer/footer-bg.png"
            alt=""
            fill
            loading="lazy"
            sizes="65vw"
            className="object-cover object-center"
          />

          {/* Turquoise gradient */}
          <div
            className={`absolute inset-0 ${ar
                ? "bg-gradient-to-r from-[#0B3734]/60 via-[#C9F7F1]/55 to-[#ffffff]/80"
                : "bg-gradient-to-l from-[#0B3734]/60 via-[#C9F7F1]/55 to-[#ffffff]/80"
              }`}
          />
        </div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 sm:px-6 lg:px-7">
        {/* Breadcrumb aligned with the right image */}
        <div className="flex min-h-[88px] items-end pb-4 lg:justify-start">
          <PropertyBreadcrumb
            offering={offering}
            locale={locale}
            isInvestment={isInvestment}
          />
        </div>

        {/* RTL: first column is RIGHT */}
        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,0.64fr)_minmax(0,1fr)] lg:gap-8">
          {/* Right: Main image and price */}
          <div className="min-w-0 space-y-4">
            <MainPropertyImage
              images={images}
              activeIndex={activeIndex}
              onChange={setSelectedImage}
              title={title}
              locale={locale}
            />

            <PropertyPriceSummary
              offering={offering}
              item={item}
              type={type}
              locale={locale}
            />
          </div>

          {/* Left: Thumbnails, Tabs and Details */}
          <div className="min-w-0">
            {/* Desktop thumbnails overlap bottom of banner */}
            <div className="relative hidden h-[220px] w-fit items-end justify-center pb-2 lg:flex">
              <PropertyThumbnails
                images={images}
                activeIndex={activeIndex}
                onChange={setSelectedImage}
                title={title}
              />
            </div>

            {/* Mobile thumbnails appear below the image column */}
            <div className="mb-5 lg:hidden">
              <PropertyThumbnails
                images={images}
                activeIndex={activeIndex}
                onChange={setSelectedImage}
                title={title}
              />
            </div>

            <div className="mt-3 lg:mt-4">
              <PropertyDetailsTabs
                type={type}
                locale={locale}
                activeTab={activeTab}
                onTabChange={setActiveTab}
              />
            </div>

            <div className="pt-5">
              {activeTab === "details" && (
                <div
                  id="property-panel-details"
                  role="tabpanel"
                  aria-labelledby="property-tab-details"
                  tabIndex={0}
                  className="min-w-0 space-y-6"
                >
                  <PropertyHeading
                    offering={offering}
                    item={item}
                    title={title}
                    locale={locale}
                    isInvestment={isInvestment}
                  />

                  <CompactInfo item={item} locale={locale} />

                  {description && (
                    <section className="space-y-1.5">
                      <h2 className="text-xs font-semibold text-[#929B99]">
                        {ar
                          ? "تفاصيل العقار"
                          : "Property Details"}
                      </h2>

                      <p className="text-xs leading-6 text-[#98A3A0]">
                        {description}
                      </p>
                    </section>
                  )}

                  {/* RTL: Map on right, Developer on left */}
                  <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2">
                    <div className="min-w-0">
                      <OfferingLocation
                        offering={offering}
                        locale={locale}
                      />
                    </div>

                    <div className="min-w-0">
                      <PropertyDeveloper
                        key={offering.id}
                        developer={offering.developer}
                        locale={locale}
                        unitsHref={
                          type === "units"
                            ? `/${locale}/offerings/${encodeURIComponent(
                              offering.slug
                            )}`
                            : null
                        }
                      />
                    </div>
                  </div>

                  <PropertyFacilities
                    item={item}
                    locale={locale}
                  />

                  {item.features?.length > 0 && (
                    <PropertyFeatures
                      features={item.features}
                      locale={locale}
                    />
                  )}

                  <PropertyTour
                    key={`${offering.id}-${item.id}`}
                    videoUrl={item.tourVideo}
                    poster={
                      item.image ??
                      item.images?.[0] ??
                      offering.images?.[0] ??
                      null
                    }
                    locale={locale}
                  />
                </div>
              )}

              {activeTab === "payment" && !isInvestment && (
                <div
                  id="property-panel-payment"
                  role="tabpanel"
                  aria-labelledby="property-tab-payment"
                  tabIndex={0}
                >
                  <UnitPaymentPlan
                    key={`${offering.id}-${item.id}`}
                    plans={item.paymentPlans}
                    currency={offering.currency}
                    locale={locale}
                  />
                </div>
              )}

              {activeTab === "investment" &&
                isInvestment && (
                  <div
                    id="property-panel-investment"
                    role="tabpanel"
                    aria-labelledby="property-tab-investment"
                    tabIndex={0}
                  >
                    <InvestmentInformation
                      share={item}
                      currency={offering.currency}
                      locale={locale}
                    />
                  </div>
                )}

              {activeTab === "contract" && (
                <div
                  id="property-panel-contract"
                  role="tabpanel"
                  aria-labelledby="property-tab-contract"
                  tabIndex={0}
                >
                  <PropertyContractTerms
                    terms={item.contractTerms}
                    locale={locale}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
