import type { Locale } from "./locales";

/** Deep shape helper so every locale satisfies the exact structure of `en`. */
export type Shape<T> = {
  [K in keyof T]: T[K] extends (...args: infer A) => string
    ? (...args: A) => string
    : T[K] extends string
      ? string
      : T[K] extends readonly (infer U)[]
        ? readonly Shape<U>[]
        : T[K] extends object
          ? Shape<T[K]>
          : T[K];
};

export function pickDict<T>(dict: Record<Locale, T>, locale: Locale): T {
  return dict[locale] ?? dict.en;
}

export function localizeItem<T extends { id: string }>(
  item: T,
  overrides: Partial<Record<string, Partial<T>>> | undefined
): T {
  if (!overrides) return item;
  const patch = overrides[item.id];
  if (!patch) return item;
  return { ...item, ...patch };
}
