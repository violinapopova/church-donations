export type Purpose = {
	id: string;
	label: string;
	reference: string;
};

export type Fact = {
	label: string;
	value: string;
};

export const parish = {
	name: "Храм „Св. Пантелеймон“",
	place: "с. Церово",
	address: "В началото на с. Церово, Благоевград",
	hours: "[Работно време]",
	phone: "[Телефон]",
	email: "[имейл@храм.bg]",
	priest: "[Име на свещеника]",
	arrival: "Храмът е в началото на с. Церово, на пътя към Благоевград.",
};

export const storySources = [
	{
		title: "Вярата на с. Церово построи църква за чудо и приказ",
		publisher: "Илинден Прес",
		date: "16 ноември 2020",
		href: "https://ilindenpres.bg/19404-vyarata-na-cerovo-postroi-curkva-za-chudo-i-prikaz/",
	},
	{
		title: "500 000 евро делят църквата в с. Церово от изографисване и довършване",
		publisher: "Илинден Прес",
		date: "2 февруари 2026",
		href: "https://ilindenpres.bg/46830-500-000-evro-delyat-curkvata-v-cerovo-ot-izografisvane-i-dovurshvane/",
	},
];

export const storySource = storySources[0];

export const photos = [
	{
		src: "/photos/church-9.png",
		alt: "Храм „Св. Пантелеймон“ над пътя, с Благоевград в долината",
	},
	{
		src: "/photos/church-2.png",
		alt: "Храмът в строеж, със скеле, камбанария и меден купол",
	},
	{
		src: "/photos/church-8.png",
		alt: "Южната фасада на храма със скеле и поглед към града",
	},
	{
		src: "/photos/church-1.png",
		alt: "Камбанарията и входът на храма по време на строежа",
	},
	{
		src: "/photos/church-3.png",
		alt: "Камбанарията и куполът с кръстове на фона на небето",
	},
	{
		src: "/photos/church-4.png",
		alt: "Камбанарията и прозорците на купола",
	},
	{
		src: "/photos/church-5.png",
		alt: "Медният купол с кръст",
	},
	{
		src: "/photos/church-6.png",
		alt: "Камбанарията отдолу, с отвор за камбаната",
	},
	{
		src: "/photos/church-7.png",
		alt: "Деца играят на площада в с. Церово",
	},
	{
		src: "/photos/church-10.png",
		alt: "Хора се събират на трапеза под аркадата на храма",
	},
];

export const nav = [
	{ href: "/events", label: "Събития" },
	{ href: "/projects", label: "Проекти" },
	{ href: "/donate", label: "Направи дарение" },
	{ href: "/gallery", label: "Галерия" },
	{ href: "/about", label: "За храма" },
	{ href: "/contacts", label: "Контакти" },
];

export const churchEvents = [
	{
		when: "13 март 2021",
		text: "На 13 март 2021 г. за първи път бие камбаната на храма – сребърна камбана, отлята във Воронеж и осветена от Неврокопския митрополит Серафим.",
	},
	{
		when: "2020–2021",
		text: "Сградата е издигната около 2020 г. Довършването и изографисването продължават на етапи.",
	},
	{
		when: "4 юни 2016",
		text: "Неврокопският митрополит Серафим полага основния камък на храма.",
	},
	{
		when: "11 септември 2011",
		text: "Неврокопският митрополит Натанаил прави първата копка на храм „Свети Пантелеймон“.",
	},
	{
		when: "1998",
		text: "Създадено и регистрирано е църковно настоятелство с цел изграждане на храм в селото.",
	},
];

export const news = [
	{
		title: "Храмът има нужда от изографисване",
		summary:
			"Въпреки че грубият строеж е приключил преди години, към публикации от началото на 2026 г. вътрешното довършване остава недовършено – все още липсват пълно изографисване, иконостас, олтар и владишки трон, а по оценки от местни публикации за довършването са нужни около 500 000 евро.",
		date: "2 февруари 2026",
		href: "/donate",
		photo: photos[1],
	},
	{
		title: "Първият храм на с. Церово",
		summary: "Селото вдига храм „Св. Пантелеймон“ след двадесет и две години усилия.",
		date: "2020",
		href: "/about",
		photo: photos[0],
	},
];

export const pages: Record<string, { title: string; lead: string; body: string[] }> = {
	events: {
		title: "Събития",
		lead: "Първата копка за православния храм „Свети Пантелеймон“ в с. Церово е направена на 11 септември 2011 г. от Неврокопския митрополит Натанаил.",
		body: [],
	},
	projects: {
		title: "Проекти",
		lead: "Довършване и изографисване на храм „Св. Пантелеймон“.",
		body: [
			"Сградата е издигната, а камбаната бие от 13 март 2021 г. Вътре още няма олтар, иконостас и владишки трон.",
			"Росен Едипов посочва, че кабелите за електрическата инсталация са купени. Следват вътрешните мазилки и кампания за стенописите.",
			"За пълното довършване и изографисване са нужни поне 500 000 евро.",
		],
	},
	gallery: {
		title: "Галерия",
		lead: "Снимки от живота на храма.",
		body: [
			"Снимките от строежа са публикувани с разрешение на Илинден Прес. Последната показва хора, събрани под аркадата на храма.",
		],
	},
	contacts: {
		title: "Контакти",
		lead: "Връзка с храма.",
		body: [
			parish.address,
			parish.hours,
			parish.phone,
			parish.priest,
			parish.email,
			parish.arrival,
		],
	},
};

export const account = {
	bank: "Интернешънъл Асет Банк",
	holder: "ЦЪРКВА СВЕТИ ПАНТЕЛЕЙМОН С.ЦЕРОВО",
	qrName: "TSARKVA SVETI PANTELEYMON",
	iban: "BG52IABG80981402442201",
	bic: "IABGBGSF",
	currency: "EUR" as const,
	eik: "181362200",
	purposes: [
		{
			id: "fresco",
			label: "Изографисване и довършване",
			reference: "Изографисване и довършване на храма",
		},
		{ id: "current", label: "Текущи нужди на храма", reference: "Текущи нужди на храма" },
		{ id: "restore", label: "Поддръжка на храма и двора", reference: "Поддръжка на храма" },
		{ id: "school", label: "Неделно училище", reference: "Неделно училище" },
		{ id: "feast", label: "Храмов празник", reference: "Храмов празник" },
	] satisfies Purpose[],
	legal: [
		{ label: "ЕИК", value: "181362200" },
		{ label: "Наименование", value: "ЦЪРКВА СВЕТИ ПАНТЕЛЕЙМОН С.ЦЕРОВО" },
		{ label: "Седалище", value: "[Адрес по регистрация]" },
		{ label: "Ръководител", value: "[Име на свещеника]" },
	] satisfies Fact[],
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
