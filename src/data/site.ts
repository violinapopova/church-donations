export const siteUrl = "https://hramsvetipanteleimon.com";

export const photoSrcs = [
	"/photos/church-9.png",
	"/photos/church-2.png",
	"/photos/church-8.png",
	"/photos/church-1.png",
	"/photos/church-3.png",
	"/photos/church-4.png",
	"/photos/church-5.png",
	"/photos/church-6.png",
	"/photos/church-7.png",
	"/photos/church-10.png",
];

export const seoImage = "/og-image.jpg";
export const seoImageWidth = 1200;
export const seoImageHeight = 630;
export const seoImageType = "image/jpeg";

export const mapQuery = 'Църква "Св.Панталеймон", 2708 Покровник';
export const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&z=16&output=embed`;
export const mapLinkUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`;

export const account = {
	holder: "ЦЪРКВА СВЕТИ ПАНТЕЛЕЙМОН С.ЦЕРОВО",
	iban: "BG52IABG80981402442201",
	bic: "IABGBGSF",
	currency: "EUR" as const,
	eik: "181362200",
};

export const amounts = [10, 20, 50, 100] as const;

export function formatIban(iban: string) {
	return iban.replace(/(.{4})/g, "$1 ").trim();
}

export function formatEur(amount: number) {
	return new Intl.NumberFormat("bg-BG", {
		style: "currency",
		currency: "EUR",
	}).format(amount);
}
