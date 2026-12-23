
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function OfferingsHero({ locale = "ar" }) {
  const isArabic = locale === "ar";
  const Arrow = isArabic ? ChevronLeft : ChevronRight;

  const content = isArabic
    ? {
      home: "الرئيسية",
      breadcrumb: "الطروحات",
      title: "الوحدات العقارية",
      description:
        "اكتشف أحدث الطروحات العقارية بأفضل الأسعار وأنظمة السداد",
    }
    : {
      home: "Home",
      breadcrumb: "Offerings",
      title: "Real Estate Offerings",
      description:
        "Discover the latest real estate offerings with the best prices and payment plans.",
    };

  return (
    <section
      dir={isArabic ? "rtl" : "ltr"}
      aria-labelledby="offerings-title"
      className="relative isolate w-full rounded-b-[24px] md:rounded-b-[100px]  overflow-hidden bg-[#F8FCFB]"
    >

      {/* Property background */}
      <div className="pointer-events-none absolute inset-y-0 end-0 z-0 w-full md:w-[65%]">

        {/* Property Background */}
        <div className="pointer-events-none absolute inset-y-0 end-0 z-0 w-full md:w-[65%]">
          <div
            className="relative h-full w-full"
            style={{
              WebkitMaskImage: `linear-gradient(
        to ${isArabic ? "right" : "left"},
        #000 0%,
        #000 35%,
        rgba(0, 0, 0, 0.85) 55%,
        transparent 100%
      )`,
              maskImage: `linear-gradient(
        to ${isArabic ? "right" : "left"},
        #000 0%,
        #000 35%,
        rgba(0, 0, 0, 0.85) 55%,
        transparent 100%
      )`,
            }}
          >
            <Image
              src="/assets/images/footer/footer-bg.png"
              alt=""
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 65vw"
              className={`object-cover ${isArabic ? "object-left-center" : "object-right-center"
                }`}
            />
          </div>
        </div>

      </div>

      {/* Subtle teal overlay */}
      <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-l from-white via-white/50 to-[#20AAA6]/15 rtl:bg-gradient-to-l ltr:bg-gradient-to-r" />


      {/* Teal overlay on image */}
      {/* <div className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-l from-white via-white/50 to-[#20AAA6]/15 rtl:bg-gradient-to-r" /> */}

      {/* Content */}
      <div className="container-page relative  z-10 mx-auto flex min-h-[260px] max-w-[1440px] items-center px-5 py-12 sm:min-h-[290px] sm:px-8 lg:min-h-[310px] lg:px-12">
        <div className="relative z-10 w-full max-w-[620px]">

          {/* Breadcrumb */}
          <nav
            aria-label={isArabic ? "مسار التنقل" : "Breadcrumb"}
            className="mb-5"
          >
            <ol className="flex flex-wrap items-center gap-2 text-sm">
              <li>
                <Link
                  href={`/${locale}`}
                  className="font-semibold text-[#F18B28] transition-colors hover:text-[#D76E12]"
                >
                  {content.home}
                </Link>
              </li>

              <li aria-hidden="true">
                <Arrow size={15} className="text-[#F18B28]" />
              </li>

              <li
                aria-current="page"
                className="font-semibold text-[#F18B28]"
              >
                {content.breadcrumb}
              </li>
            </ol>
          </nav>

          {/* Title */}
          <h1
            id="offerings-title"
            className="text-[30px] font-black leading-tight text-[#071F1D] sm:text-[36px] lg:text-[42px]"
          >
            {content.title}
          </h1>

          {/* Description */}
          <p className="mt-4 max-w-[570px] text-sm font-medium leading-8 text-[#87969A] sm:text-base">
            {content.description}
          </p>
        </div>
      </div>
    </section>
  );
}
