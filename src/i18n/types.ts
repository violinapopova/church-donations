export const locales = ["bg", "en", "ru"] as const;

export type Locale = (typeof locales)[number];

export type Photo = {
	src: string;
	alt: string;
};

export type NavItem = {
	href: string;
	label: string;
};

export type NewsItem = {
	title: string;
	summary: string;
	date: string;
	href: string;
	photoIndex: number;
};

export type EventItem = {
	when: string;
	text: string;
};

export type Milestone = {
	year: string;
	text: string;
};

export type PageCopy = {
	title: string;
	lead: string;
	description: string;
	body: string[];
};

export type StorySource = {
	title: string;
	publisher: string;
	date: string;
	href: string;
};

export type Dictionary = {
	htmlLang: string;
	ogLocale: string;
	parish: {
		name: string;
		place: string;
		address: string;
		phone: string;
		priest: string;
		arrival: string;
		region: string;
		alternateName: string;
	};
	ui: {
		skip: string;
		menu: string;
		navAria: string;
		language: string;
		contact: string;
		onSite: string;
		donate: string;
		directions: string;
		mapAddress: string;
		mapTitle: string;
		openMap: string;
		photoCredit: string;
		galleryCredit: string;
		gatheringCaption: string;
		news: string;
		homeLead: string;
		homeIntro: string;
		aboutEyebrow: string;
		aboutTitle: string;
		aboutLead: string;
		aboutP1: string;
		aboutP2: string;
		aboutP3: string;
		storyCredit: string;
		thanksTitle: string;
		thanksDescription: string;
		thanksBody: string;
		backHome: string;
		copyIban: string;
		copiedIban: string;
		copyFailed: string;
		bankTransfer: string;
		important: string;
		capitalLetters: string;
		client: string;
		eik: string;
		bank: string;
		currency: string;
		purpose: string;
		purposeValue: string;
		carouselRole: string;
		carouselLabel: string;
		prevPhoto: string;
		nextPhoto: string;
		photoOf: string;
		photoN: string;
	};
	seo: {
		homeTitle: string;
		homeDescription: string;
		aboutTitle: string;
		aboutDescription: string;
		donateTitle: string;
		donateDescription: string;
		ogImageAlt: string;
	};
	nav: NavItem[];
	photoAlts: string[];
	news: NewsItem[];
	events: EventItem[];
	milestones: Milestone[];
	pages: Record<string, PageCopy>;
	storySources: StorySource[];
	bankName: string;
};
