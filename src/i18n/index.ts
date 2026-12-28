import { bg } from "./bg";
import { en } from "./en";
import { ru } from "./ru";
import { locales, type Dictionary, type Locale, type Photo } from "./types";
import { photoSrcs } from "../data/site";

const dictionaries: Record<Locale, Dictionary> = { bg, en, ru };

export { locales, type Dictionary, type Locale, type Photo };

export function isLocale(value: string | undefined): value is Locale {
	return locales.includes(value as Locale);
}

export function getLocale(currentLocale: string | undefined): Locale {
	return isLocale(currentLocale) ? currentLocale : "bg";
}

export function getDictionary(locale: Locale): Dictionary {
	return dictionaries[locale];
}

export function getPhotos(locale: Locale): Photo[] {
	const dict = getDictionary(locale);
	return photoSrcs.map((src, index) => ({
		src,
		alt: dict.photoAlts[index] ?? "",
	}));
}

export function stripLocalePrefix(pathname: string): string {
	const clean = pathname.replace(/\/$/, "") || "/";
	const match = clean.match(/^\/(en|ru)(\/.*)?$/);
	if (!match) return clean;
	return match[2] || "/";
}

export function localizePath(locale: Locale, path: string): string {
	const clean = path === "/" ? "/" : path.replace(/\/$/, "");
	if (locale === "bg") return clean;
	if (clean === "/") return `/${locale}`;
	return `/${locale}${clean}`;
}

export function fill(template: string, values: Record<string, string>): string {
	return template.replace(/\{(\w+)\}/g, (_, key: string) => values[key] ?? "");
}

export const languageLabels: Record<Locale, string> = {
	bg: "БГ",
	en: "EN",
	ru: "RU",
};
