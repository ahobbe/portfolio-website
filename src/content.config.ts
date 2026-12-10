import {defineCollection} from "astro:content";
import {glob} from "astro/loaders";

const content = defineCollection({
	loader: glob({pattern: "**/*.{md,mdx}", base: "./src/content"}),
});

export const collections = {content};