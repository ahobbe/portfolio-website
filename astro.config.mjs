// @ts-check
import {defineConfig, fontProviders} from "astro/config";
import {SITE} from "./src/consts";

// https://astro.build/config
export default defineConfig({
	site: SITE.url,
	base: SITE.base,

	fonts: [{
		provider: fontProviders.local(),
		name: "Geist",
		cssVariable: "--font-geist",
		options: {
			variants: [
				{
					src: ["./src/assets/fonts/geist-normal.woff2"],
					weight: "100 900",
					style: "normal"
				},
				{
					src: ["./src/assets/fonts/geist-italic.woff2"],
					weight: "100 900",
					style: "italic"
				}
			]
		}
	}]
});