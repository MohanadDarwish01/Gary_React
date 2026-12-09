
import { Cairo, Inter } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";

import { direction, isLocale, locales } from "@/i18n/config";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";

// Fonts
const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Generate Arabic and English routes
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

// SEO Metadata
export async function generateMetadata({ params }) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    return {};
  }

  return {
    title: {
      default:
        lang === "ar"
          ? "جاري | منصة عقارية"
          : "JARY | Real Estate",
      template: "%s | JARY",
    },

    description:
      lang === "ar"
        ? "استكشف المشروعات والوحدات والطروحات العقارية على جاري"
        : "Explore real estate projects, units and offerings with JARY",
  };
}

// Main Locale Layout
export default async function LocaleLayout({ children, params }) {
  const { lang } = await params;

  if (!isLocale(lang)) {
    notFound();
  }

  return (
    <html
      lang={lang}
      dir={direction(lang)}
      className={`${cairo.variable} ${inter.variable}`}
    >
      <body
        className={`flex min-h-screen flex-col ${
          lang === "ar"
            ? "font-[family-name:var(--font-cairo)]"
            : "font-[family-name:var(--font-inter)]"
        }`}
      >
        <Header locale={lang} />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer locale={lang} />
      </body>
    </html>
  );
}
