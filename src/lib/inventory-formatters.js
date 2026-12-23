
export function localized(value, locale = "ar") {
  if (value == null) return "";

  if (typeof value !== "object") {
    return String(value);
  }

  return value[locale] ?? value.ar ?? value.en ?? "";
}

export function formatInventoryPrice(value) {
  if (value == null || !Number.isFinite(Number(value))) {
    return "—";
  }

  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(Number(value));
}
