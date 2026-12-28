export const LOCALE_CODES = [
  "en",
  "zh-Hant",
  "zh-Hans",
  "ja",
  "ko",
  "es",
  "fr",
  "de"
] as const;

export type Locale = (typeof LOCALE_CODES)[number];

export interface LocaleMeta {
  code: Locale;
  path: string; // URL prefix segment (empty string for English)
  short: string;
  native: string;
  htmlLang: string;
  ogLocale: string;
}

export const LOCALES: readonly LocaleMeta[] = [
  { code: "en", path: "", short: "EN", native: "English", htmlLang: "en", ogLocale: "en_US" },
  { code: "zh-Hant", path: "zh-hant", short: "繁", native: "繁體中文", htmlLang: "zh-Hant", ogLocale: "zh_TW" },
  { code: "zh-Hans", path: "zh-hans", short: "简", native: "简体中文", htmlLang: "zh-Hans", ogLocale: "zh_CN" },
  { code: "ja", path: "ja", short: "JA", native: "日本語", htmlLang: "ja", ogLocale: "ja_JP" },
  { code: "ko", path: "ko", short: "KO", native: "한국어", htmlLang: "ko", ogLocale: "ko_KR" },
  { code: "es", path: "es", short: "ES", native: "Español", htmlLang: "es", ogLocale: "es_ES" },
  { code: "fr", path: "fr", short: "FR", native: "Français", htmlLang: "fr", ogLocale: "fr_FR" },
  { code: "de", path: "de", short: "DE", native: "Deutsch", htmlLang: "de", ogLocale: "de_DE" }
] as const;

export const DEFAULT_LOCALE: Locale = "en";

const BY_CODE = new Map<Locale, LocaleMeta>(LOCALES.map((l) => [l.code, l]));

export function getLocaleMeta(locale: Locale): LocaleMeta {
  return BY_CODE.get(locale) ?? LOCALES[0];
}

export function normalizeLang(raw: string | null | undefined): Locale | null {
  if (!raw || typeof raw !== "string") return null;
  const s = raw.trim().toLowerCase().replace(/_/g, "-");
  if (s === "zh-hant" || s === "zh-tw" || s === "zh-hk" || s === "zh-mo" || s.startsWith("zh-hant-")) return "zh-Hant";
  if (s === "zh-hans" || s === "zh-cn" || s === "zh-sg" || s === "zh-my" || s === "zh" || s.startsWith("zh-hans-")) return "zh-Hans";
  if (s.startsWith("ja")) return "ja";
  if (s.startsWith("ko")) return "ko";
  if (s.startsWith("es")) return "es";
  if (s.startsWith("fr")) return "fr";
  if (s.startsWith("de")) return "de";
  if (s.startsWith("en")) return "en";
  return null;
}

/** Build a localized route path (always trailing-slash normalized). */
export function localePath(locale: Locale, route: string): string {
  const cleanRoute = route.replace(/^\/+|\/+$/g, "");
  const prefix = getLocaleMeta(locale).path;
  if (!prefix && !cleanRoute) return "/";
  if (!prefix) return `/${cleanRoute}/`;
  if (!cleanRoute) return `/${prefix}/`;
  return `/${prefix}/${cleanRoute}/`;
}

/** Build getStaticPaths() array for `[...locale]` routes. */
export function localeStaticPaths() {
  return LOCALES.map((l) => ({
    params: { locale: l.path === "" ? undefined : l.path },
    props: { locale: l.code }
  }));
}
