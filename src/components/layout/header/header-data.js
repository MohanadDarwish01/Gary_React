
export const navigationLinks = [
  { key: "home", href: "" },
  { key: "projects", href: "/projects" },
  { key: "units", href: "/units" },
  { key: "developers", href: "/developers" },
  { key: "offerings", href: "/offerings" },
  { key: "about", href: "/about" },
];

export const locations = [
  { id: "new-cairo", ar: "القاهرة الجديدة", en: "New Cairo" },
  { id: "sheikh-zayed", ar: "الشيخ زايد", en: "Sheikh Zayed" },
  { id: "new-capital", ar: "العاصمة الإدارية", en: "New Capital" },
  { id: "october", ar: "6 أكتوبر", en: "6th of October" },
];

export function isActiveRoute(pathname, locale, href) {
  const route = `/${locale}${href}`;

  return href === ""
    ? pathname === `/${locale}` ||
        pathname === `/${locale}/`
    : pathname === route ||
        pathname.startsWith(`${route}/`);
}
