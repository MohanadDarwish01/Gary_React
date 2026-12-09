
export const locales = ["ar", "en"];

export const defaultLocale = "ar";

export function isLocale(value) {
  return locales.includes(value);
}

export function direction(locale) {
  return locale === "ar" ? "rtl" : "ltr";
}
