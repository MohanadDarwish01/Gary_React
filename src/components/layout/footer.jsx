
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Mail,
  Phone,
  Headphones,
  MessageCircle,
  ArrowLeft,
  ArrowRight,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
} from "react-icons/fa6";

const translations = {
  ar: {
    description:
      "منصة عقارية متكاملة تساعدك على العثور على عقارك المثالي والاستثمار بثقة ومتابعة أحدث المشروعات في مكان واحد",
    quickLinks: "روابط سريعة",
    about: "عن جاري",
    support: "الدعم والمساعدة",
    newsletter: "اشترك في نشرتنا البريدية",
    newsletterDescription:
      "كن أول من يعرف عن أحدث المشروعات والفرص الاستثمارية",
    emailPlaceholder: "أدخل بريدك الإلكتروني",
    subscribe: "اشترك الآن",
    unavailable: "خدمة الاشتراك غير متاحة حالياً",
    links: {
      home: "الرئيسية",
      projects: "المشروعات",
      units: "الوحدات",
      developers: "المطورون",
      whoWeAre: "من نحن",
      howItWorks: "كيف تعمل المنصة",
      faq: "الأسئلة الشائعة",
      terms: "شروط الاستخدام",
      privacy: "سياسة الخصوصية",
      contact: "تواصل معنا",
      help: "مركز المساعدة",
    },
  },
  en: {
    description:
      "A complete real estate platform helping you find your ideal property, invest with confidence, and explore the latest developments in one place.",
    quickLinks: "Quick Links",
    about: "About JARY",
    support: "Support & Help",
    newsletter: "Subscribe to Our Newsletter",
    newsletterDescription:
      "Be the first to discover the latest projects and investment opportunities.",
    emailPlaceholder: "Enter your email address",
    subscribe: "Subscribe Now",
    unavailable: "Newsletter subscription is not available yet",
    links: {
      home: "Home",
      projects: "Projects",
      units: "Units",
      developers: "Developers",
      whoWeAre: "Who We Are",
      howItWorks: "How It Works",
      faq: "Frequently Asked Questions",
      terms: "Terms of Use",
      privacy: "Privacy Policy",
      contact: "Contact Us",
      help: "Help Center",
    },
  },
};

function FooterLinks({ title, links }) {
  return (
    <div className="min-w-0">
      <h3 className="mb-7 text-[18px] font-black text-[#061F1D] xl:text-[20px]">
        {title}
      </h3>

      <ul className="flex flex-col gap-4">
        {links.map((item) => (
          <li key={`${item.href}-${item.label}`}>
            <Link
              href={item.href}
              className="text-[15px] font-medium text-[#061F1D] underline underline-offset-2 transition-colors hover:text-white xl:text-[17px]"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function FooterNewsletter({ locale, t }) {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isArabic = locale === "ar";
  const Arrow = isArabic ? ArrowLeft : ArrowRight;

  function handleSubmit(event) {
    event.preventDefault();

    // Connect to the newsletter API later.
    setSubmitted(true);
  }

  return (
    <div className="min-w-0">
      <h3 className="text-[18px] font-black text-[#061F1D] xl:text-[20px]">
        {t.newsletter}
      </h3>

      <p className="mt-7 max-w-[420px] text-[15px] leading-[1.9] text-[#061F1D] xl:text-[18px]">
        {t.newsletterDescription}
      </p>

      <form onSubmit={handleSubmit} className="mt-7">
        <div className="relative">
          <label htmlFor="footer-email" className="sr-only">
            {t.emailPlaceholder}
          </label>

          <input
            id="footer-email"
            type="email"
            required
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setSubmitted(false);
            }}
            placeholder={t.emailPlaceholder}
            className="h-[70px] w-full rounded-[24px] border-0 bg-white px-6 pe-14 text-[14px] text-[#061F1D] shadow-sm outline-none placeholder:text-[#061F1D] focus:ring-2 focus:ring-[#061F1D]/25 xl:h-[86px] xl:text-base"
          />

          <Mail
            size={23}
            strokeWidth={1.7}
            className="pointer-events-none absolute end-6 top-1/2 -translate-y-1/2 text-[#061F1D]"
          />
        </div>

        <div className="mt-7 flex justify-start">
          <button
            type="submit"
            className="group inline-flex min-h-[52px] items-center gap-3 rounded-full bg-[#061F1D] p-[7px] ps-6 text-sm font-bold text-white transition-all duration-300 hover:bg-[#12413D]"
          >

            {t.subscribe}
            <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-[#061F1D] transition-transform group-hover:scale-105">
              <Arrow size={21} />
            </span>


          </button>
        </div>

        {submitted && (
          <p role="status" className="mt-3 text-sm text-[#061F1D]">
            {t.unavailable}
          </p>
        )}
      </form>
    </div>
  );
}

export function Footer({ locale = "ar" }) {
  const isArabic = locale === "ar";
  const t = translations[locale] ?? translations.ar;

  const quickLinks = [
    { label: t.links.home, href: `/${locale}` },
    { label: t.links.projects, href: `/${locale}/projects` },
    { label: t.links.units, href: `/${locale}/units` },
    { label: t.links.developers, href: `/${locale}/developers` },
  ];

  const aboutLinks = [
    { label: t.links.whoWeAre, href: `/${locale}/about` },
    { label: t.links.howItWorks, href: `/${locale}/about` },
    { label: t.links.faq, href: `/${locale}/faq` },
    { label: t.links.terms, href: `/${locale}/terms` },
    { label: t.links.privacy, href: `/${locale}/privacy` },
  ];

  const supportLinks = [
    {
      label: t.links.contact,
      href: `/${locale}/contact`,
      icon: Phone,
    },
    {
      label: t.links.help,
      href: `/${locale}/help-center`,
      icon: Headphones,
    },
    {
      label: "info@jary.com",
      href: "mailto:info@jary.com",
      icon: Mail,
    },
    {
      label: "+20 123 456 7890",
      href: "tel:+201234567890",
      icon: Phone,
    },
  ];

  const socialLinks = [
    { name: "TikTok", Icon: FaTiktok, href: null },
    { name: "Instagram", Icon: FaInstagram, href: null },
    { name: "Facebook", Icon: FaFacebookF, href: null },
  ];

  return (
    <footer
      dir={isArabic ? "rtl" : "ltr"}
      className="relative w-full overflow-hidden rounded-se-[90px] bg-[#28B5AF] text-[#061F1D] lg:rounded-se-[130px]"
    >
      {/* Background image */}

      <div
        className="pointer-events-none absolute inset-y-0 end-0 z-0 w-full lg:w-[50%]"
        style={{
          WebkitMaskImage: `linear-gradient(
      to ${isArabic ? "right" : "left"},
      black 30%,
      transparent 100%
    )`,
          maskImage: `linear-gradient(
      to ${isArabic ? "right" : "left"},
      black 30%,
      transparent 100%
    )`,
        }}
      >
        <Image
          src="/assets/images/footer/footer-bg.png"
          alt=""
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center"
        />
      </div>


      {/* Transparent gradient overlay */}
      <div
        className={`
      pointer-events-none absolute inset-0 z-[1]
      ${isArabic
            ? "bg-gradient-to-l from-[#7BD8D3] via-[#26B4AE]/75 to-[#159B9B]/35"
            : "bg-gradient-to-r from-[#7BD8D3] via-[#26B4AE]/75 to-[#159B9B]/35"
          }
    `}
      />
      {/* Main content */}
      <div className="container-page relative z-10 mx-auto max-w-[1920px] px-5 pb-16 pt-20 sm:px-8 lg:px-12 lg:pb-24 lg:pt-24 xl:px-16">
        <div className="grid grid-cols-1 items-start gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.9fr_1.15fr_1.5fr] xl:gap-x-12">

          {/* Brand */}
          <div className="min-w-0 sm:col-span-2 lg:col-span-1">
            {/* <Link
              href={`/${locale}`}
              aria-label="JARY Home"
              className="inline-flex items-center"
            >
              <Image
                src="/assets/images/jary-logo.png"
                alt=""
                fill
                sizes="100vw"
                loading="eager"
                className="object-cover"
              />
            </Link> */}

             <Image
                src="/assets/images/jary-logo.png"
                alt=""
                fill
                sizes="100px"
                loading="eager"
                className="!w-[100px] object-cover"
              />

            <p className="mt-7 max-w-[365px] text-[15px] leading-[1.9] xl:text-[18px]">
              {t.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              {socialLinks.map(({ name, Icon, href }) =>
                href ? (
                  <a
                    key={name}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={name}
                    className="flex size-12 items-center justify-center rounded-full bg-white text-[#061F1D] transition hover:-translate-y-1 hover:bg-[#061F1D] hover:text-white"
                  >
                    <Icon size={20} />
                  </a>
                ) : (
                  <span
                    key={name}
                    title={`${name} — coming soon`}
                    aria-hidden="true"
                    className="flex size-12 items-center justify-center rounded-full bg-white text-[#061F1D]"
                  >
                    <Icon size={20} />
                  </span>
                )
              )}
            </div>
          </div>

          {/* Quick links */}
          <FooterLinks title={t.quickLinks} links={quickLinks} />

          {/* About */}
          <FooterLinks title={t.about} links={aboutLinks} />

          {/* Support */}
          <div className="min-w-0">
            <h3 className="mb-7 text-[18px] font-black xl:text-[20px]">
              {t.support}
            </h3>

            <ul className="flex flex-col gap-4">
              {supportLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="inline-flex items-center gap-3 text-[15px] font-medium underline underline-offset-2 transition-colors hover:text-white xl:text-[17px]"
                    >
                      <Icon size={21} strokeWidth={1.6} className="shrink-0" />

                      <span
                        dir={
                          item.href.startsWith("mailto:") ||
                            item.href.startsWith("tel:")
                            ? "ltr"
                            : undefined
                        }
                      >
                        {item.label}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Newsletter */}
          <FooterNewsletter locale={locale} t={t} />
        </div>
      </div>
    </footer>
  );
}
