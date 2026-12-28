// @ts-check
import { defineConfig } from "astro/config";

import node from "@astrojs/node";
import vercel from "@astrojs/vercel";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

// https://astro.build/config
export default defineConfig({
	site: "https://hramsvetipanteleimon.com",
	i18n: {
		locales: ["bg", "en", "ru"],
		defaultLocale: "bg",
		routing: { prefixDefaultLocale: false },
	},
	adapter: process.env.VERCEL ? vercel() : node({
		mode: "standalone",
	}),

	integrations: [
		react(),
		sitemap({
			i18n: {
				defaultLocale: "bg",
				locales: {
					bg: "bg-BG",
					en: "en",
					ru: "ru",
				},
			},
			filter: (page) => !page.includes("/donate/thanks") && !page.includes("/api/"),
			serialize(item) {
				if (item.url !== "https://hramsvetipanteleimon.com/" && item.url.endsWith("/")) {
					return { ...item, url: item.url.slice(0, -1) };
				}
				return item;
			},
		}),
	],

	vite: {
		plugins: [tailwindcss()],
	},
});
