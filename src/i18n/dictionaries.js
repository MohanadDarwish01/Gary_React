
import { defaultLocale } from "./config";

const dictionaries = {
  ar: {
    brand: "جاري",

    nav: {
      home: "الرئيسية",
      projects: "المشروعات",
      units: "الوحدات",
      developers: "المطورون",
      offerings: "الطروحات",
      about: "عن جاري",
    },

    actions: {
      explore: "استكشف المشروعات",
      discover: "اكتشف الوحدات",
      menu: "فتح القائمة",
      close: "إغلاق القائمة",
      language: "En",
    },

    home: {
      eyebrow: "مستقبلك العقاري يبدأ هنا",
      heading: "اكتشف فرصتك العقارية القادمة مع جاري",
      description:
        "منصة واحدة لاستكشاف المشروعات والوحدات والطروحات العقارية بسهولة ووضوح.",
      exploreTitle: "مساحة مصممة لرحلتك العقارية",
      exploreDescription:
        "ابحث، قارن، واستكشف الخيارات المناسبة لاحتياجاتك. سنبني تفاصيل التجربة شاشة بشاشة.",
    },

    footer: {
      description: "رحلتك العقارية أصبحت أبسط.",
      links: "روابط سريعة",
      copyright: "جميع الحقوق محفوظة.",
    },
  },

  en: {
    brand: "JARY",

    nav: {
      home: "Home",
      projects: "Projects",
      units: "Units",
      developers: "Developers",
      offerings: "Offerings",
      about: "About JARY",
    },

    actions: {
      explore: "Explore projects",
      discover: "Discover units",
      menu: "Open menu",
      close: "Close menu",
      language: "Ar",
    },

    home: {
      eyebrow: "Your property journey starts here",
      heading: "Find your next real estate opportunity with JARY",
      description:
        "One place to explore developments, properties, and real estate offerings with confidence.",
      exploreTitle: "Designed for your property journey",
      exploreDescription:
        "Search, compare, and explore what suits you. We'll build the experience one screen at a time.",
    },

    footer: {
      description: "A simpler way to explore real estate.",
      links: "Quick links",
      copyright: "All rights reserved.",
    },
  },
};

export function getDictionary(locale) {
  return dictionaries[locale] ?? dictionaries[defaultLocale];
}
