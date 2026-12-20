export type Locale = "tr" | "en" | "ar";
export type TermLayer = "standard" | "technical";

export const isRtl = (locale: Locale) => locale === "ar";
export const dirFor = (locale: Locale): "ltr" | "rtl" => (isRtl(locale) ? "rtl" : "ltr");
