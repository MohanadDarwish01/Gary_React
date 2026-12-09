
import Link from "next/link";
import { ArrowLeft, ArrowRight, Plane } from "lucide-react";

import { HeroMedia } from "./hero-media";
import { HeroSearch } from "./hero-search";

function FlightDecoration({ locale }) {
  const isArabic = locale === "ar";

  return (
    <div
      aria-hidden="true"
      dir="ltr"
      className="mb-5 flex h-14 w-fit items-center text-[#20AAA6] sm:h-16"
    >
      <div
        className={`flex items-center gap-1 ${
          isArabic ? "scale-x-100" : "-scale-x-100"
        }`}

        
      >

        <Plane
          size={28}
          fill="currentColor"
          strokeWidth={1.5}
          className="-rotate-170  sm:size-8"
        />

        <svg
          viewBox="0 0 160 55"
          width="160"
          height="55"
          fill="none"
          className={`h-auto w-[120px] sm:w-[160px] rotate-15 `}
        >
          <path
            d="M3 35 C22 6 48 4 61 25 C74 47 55 49 59 24 C63 -3 106 4 156 29"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="3 5"
            strokeLinecap="round"
          />
        </svg>

        
      </div>
    </div>
  );
}

export function HeroSection({ locale = "ar" }) {
  const isArabic = locale === "ar";
  const Arrow = isArabic ? ArrowLeft : ArrowRight;

  const content = isArabic
    ? {
        eyebrow: "منصة جاري للعقارات",
        title: "بدّل وحدتك",
        highlight: "بسهولة",
        description:
          "بدّل شقتك بمنزلك أو وحدة أخرى بدون تعقيد، واكتشف أفضل فرص البيع والإيجار في مكان واحد.",
        button: "تصفح وحدات للبيع",
      }
    : {
        eyebrow: "JARY Real Estate Platform",
        title: "Exchange your property",
        highlight: "easily",
        description:
          "Exchange your apartment for another home or property without complications. Discover the best selling and rental opportunities in one place.",
        button: "Explore properties for sale",
      };

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate w-full overflow-hidden bg-white"
    >
      <div className="mx-auto w-full ">

        {/* Main Hero grid */}
        <div
          className="
            grid grid-cols-1
            items-center
            lg:grid-cols-[45%_55%]
            lg:min-h-[620px]
            xl:min-h-[680px]
          "
        >
          {/* MEDIA */}
          <div
            className="
              relative order-1 min-w-0
              pt-[80px]
              lg:order-2 lg:h-full lg:pt-0
            "
          >
            <div
              className="
                relative h-[280px] w-full
                sm:h-[390px]
                md:h-[460px]
                lg:h-full lg:min-h-[620px]
                xl:min-h-[680px]
              "
            >
              <HeroMedia locale={locale} />
            </div>
          </div>

          {/* CONTENT */}
          <div
            className="
              relative z-10 order-2
              flex items-center
              px-5 pb-8 pt-5
              sm:px-10 sm:pb-12 sm:pt-8
              lg:order-1
              lg:px-10 lg:py-20
              xl:px-16
              2xl:px-24
            "
          >
            <div className="w-full max-w-[540px]">
              {/* Decorative airplane */}
              <FlightDecoration locale={locale} />

              {/* Eyebrow */}
              <p className="mb-3 text-sm font-bold tracking-wide text-[#F18B28] sm:text-base xl:text-lg">
                {content.eyebrow}
              </p>

              {/* Heading */}
              <h1
                id="hero-title"
                className="
                  max-w-[580px]
                  text-[34px] font-black
                  leading-[1.25] tracking-tight
                  text-[#071F1D]
                  sm:text-[42px]
                  lg:text-[40px]
                  xl:text-[48px]
                  2xl:text-[54px]
                "
              >
                {content.title}{" "}
                <span className="text-[#20AAA6]">
                  {content.highlight}
                </span>
              </h1>

              {/* Description */}
              <p
                className="
                  mt-5 max-w-[470px]
                  text-sm leading-8
                  text-[#939BAC]
                  sm:text-base sm:leading-9
                "
              >
                {content.description}
              </p>

              {/* CTA */}
              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href={`/${locale}/units`}
                  className="
                    group inline-flex min-h-12
                    items-center justify-center gap-3
                    rounded-full
                    bg-gradient-to-l
                    from-[#20AAA6] to-[#0ABAB2]
                    px-3 py-2
                    text-sm font-bold text-white
                    transition-all duration-300
                    hover:-translate-y-0.5
                    hover:shadow-[0_8px_24px_rgba(32,170,166,0.25)]
                    focus-visible:outline-2
                    focus-visible:outline-offset-4
                    focus-visible:outline-[#20AAA6]
                  "
                >
                  <span className="px-3">
                    {content.button}
                  </span>

                  <span
                    className="
                      flex size-8 shrink-0
                      items-center justify-center
                      rounded-full bg-white
                      text-[#20AAA6]
                      transition-transform duration-300
                      group-hover:scale-110
                    "
                  >
                    <Arrow size={18} />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Floating search */}
        <div
          className="
            relative z-20
            mx-auto
            w-full max-w-[680px]
            px-5 pb-10
            sm:px-8 sm:pb-14
            lg:-mt-[100px]
            lg:pb-16
            xl:-mt-[115px]
          "
        >
          <HeroSearch locale={locale} />
        </div>
      </div>
    </section>
  );
}
