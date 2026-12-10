# Anna Hobbs Portfolio Website
My personal portfolio website built using [Astro](https://astro.build/).

## License
- The template portion of this repository is available under the [GNU AGPLv3 license](/LICENSE). This includes the Astro components in `src/components/`, the layouts in `src/layouts/`, and the styling in `src/assets/`, `src/scripts/`, `src/layouts`. `/src/pages/[section]` also contains template basics.
- The content within the `public/`, `src/images/`, `src/pages/`, and `src/content/` is not open sourced, and may not be reused without permission.

## Template information
This website template can be customized using just plain text and Markdown. Because the template was primarily created for just my own personal use, the documentation below is probably illogical at times, as it was solely written to help unconfuse my future self. Sorry.

### Getting started
Building this project requires npm.
1. Clone this repository, and enter it. (Or Fork it.)
```bash
git clone https://github.com/ahobbe/portfolio-website.git
cd portfolio-website
```

2. Remove that content (that you have not been granted permission to reuse) so that you are just left with an empty template.
```bash
rm -rf public/* src/images/* src/pages/index.astro src/pages/about.astro src/content/*
cp src/example.consts.ts src/consts.ts
```

3. Install dependencies.
```bash
npm install
```

4. Start the local development server/live preview.
```bash
npm run dev
```

5. Customize the site by altering `src/consts.ts` and adding pages to `src/pages/` or `src/content/`.

6. As long as `src/consts.ts` is properly configured, [GitHub Actions](https://docs.astro.build/en/guides/deploy/github/) will automatically deploy to [GitHub Pages](https://docs.github.com/en/pages) every time you push to `main`.

### Site defaults
Global site defaults can be modified in the `src/consts.ts` file. Variable names should be self-explanatory for the most part.

```typescript
import HomePageIcon from "./images/icon.svg";

export const SITE = {
	// GitHub Actions
	url: "https://github-username.github.io",
	base: "/repo-name",

	// Metadata
	title: "Title of website, displayed at top of browser tab",
	description: "Description that appears for site in search (and other places)",

	// Site-wide
	accentColor: "Color used throughout the site",

	// Footer
	footerSiteLinks: {
		github: "Link to GitHub account, shown in footer",
		linkedin: "Link to LinkedIn account, shown in footer",
	},
	footerTextLink: {
		text: "Text shown in bottom right of footer",
		url: "Link that clicking on the above text opens"
	},

	// Home page
	firstName: "First line of header text shown on home page",
	lastName: "Second line of header text shown on home page",
	icon: HomePageIcon,

	descriptionLine1: "First line of main text",
	descriptionLine2: "Second line of main text",
	descriptionLine3: "Third line of main text"
};
```

All of the above defaults can be overridden on an individual page by setting a new value in that page's frontmatter (except for `url` and `base`, which are per site, not per page).

**Noteworthy variables**
- `url` and `base` need to be set in order for [GitHub Actions](https://docs.astro.build/en/guides/deploy/github/) to automatically deploy to [GitHub Pages](https://docs.github.com/en/pages).
- `accentColor` can be any valid [CSS color value](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Colors/Color_values) such as hex (`#FFF`), RGB (`rgb(255, 255, 255)`), or using a named color (`white`).
- `icon` is set to `HomePageIcon`, which is an SVG that is imported at the top of the file. Change the path to change the icon. If you do not provide one, it will default to a little cat.

### Individual pages
Standalone pages (like an About page) can be added as `.md` files in the `src/pages/` folder (or in subfolders inside `src/pages/`). The frontmatter (between `---` and `---`) can be used to customize the page, and everything below that is just Markdown (technically [GitHub Flavored Markdown](https://docs.astro.build/en/guides/markdown-content/)).

> [!NOTE]  
> To use custom HTML, create `.astro` page files instead of `.md` ones. (You can mix `.astro` and `.md` files, the site does not have to consist of just one or the other.)

#### Frontmatter
The frontmatter for `.md` files can be written in `YAML` (shown below) or `TOML`. In `.astro` files, the frontmatter must be written in `TypeScript`.

**Page frontmatter example**
```yaml
---
layout: ../../layouts/ArticleLayout.astro
pageTitle: My Blog Post
topText: Text above the top line
---
```
```
# Markdown
Start writing your markdown below the --- line.
```

**Frontmatter-specific options**
- `layout` is the most important part to include. This sets the template for the page and determines how it looks and is structured. The relative path to the layout depends on how deeply nested the file is in `src/pages/`. See [Available layouts](#available-layouts) for options.
- `pageTitle` sets the browser tab title (formatted as `Page Title | Site Title` using the `title` set in `src/consts.ts`). On non-home pages, this is also used as the `h1` heading displayed at the top of the page.
- `topText` sets the text visible at the top of the page (above the top colored line). If omitted, it defaults to the site title followed by clickable links to each parent folder in the page's URL path (e.g. `Site Title / Folder / Subfolder`).

#### Available layouts
- `HomeLayout.astro` is a landing page containing your name, logo or icon, and a three line description.
- `ArticleLayout.astro` is a simple layout for written/Markdown content.
- `FolderLayout.astro` is a folder index layout that lists all content within the folder.
- `BaseLayout.astro` is a barebones starting point for other custom `.astro` layouts.

### Content pages
Markdown entries can be grouped into [content collections](https://docs.astro.build/en/guides/content-collections/) if placed in a subfolder inside `src/content/` (e.g. `src/content/projects/` or `src/content/posts/`). Collections make it possible to organize content using categories and tags.

To use this feature, put `.md` files inside a subfolder of `src/content/` instead of inside `src/pages/`. Files in these subfolders will automatically use `ArticleLayout.astro`, and do not need the `layout` property.

Folders get their own pages as well (for `src/content/projects`, the page would be at `/projects`). These use the `FolderLayout.astro` template, which lists the page titles and descriptions of all content within that folder. Markdown can be added to folder pages by creating an `index.md` file in that folder (e.g. `src/content/projects/index.md`).

**Content frontmatter example**
```yaml
---
pageTitle: Title of content
description: Description used for site metadata and displayed on folder page
order: 99
category: web development
tags: ["html", "css"]
draft: false
---
```

Content pages can have one `category`, and multiple `tags` (listed in `[]`s and separated by `,`s).

The `order` value can be set to a number to control the order content is displayed on a folder page. Folders display content in descending order, so higher values will be at the top of the page, with lower values at the bottom. Content that does not include `order` in its frontmatter is listed at the bottom after the lowest value.

`draft` is optional and can be set to either `true` or `false` (default). When set to `true`, that content will not be included in the build (created manually using `npm run build` or automatically via GitHub Actions). It will still appear in the `npm run dev` preview.