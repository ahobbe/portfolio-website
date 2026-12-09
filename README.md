# Anna Hobbs Portfolio Website
My personal portfolio website built using [Astro](https://astro.build/).

## License
- The template portion of this repository is available under the [GNU AGPLv3 license](/LICENSE). This includes the Astro components in `src/components/`, the layouts in `src/layouts/`, and the styling in `src/assets/`, `src/scripts/`, `src/layouts`.
- The content within the `public/`, `src/images/`, and `src/pages/` is not open sourced, and may not be reused without permission.

## Template information
This website template can be customized using just plain text and Markdown.

### Getting started
Building this project requires npm.
1. Clone this repository, and enter it. (Or Fork it.)
```bash
git clone https://github.com/ahobbe/portfolio-website.git
cd portfolio-website
```

2. Remove my content (that I have not granted you permission to review) so that you are just left with an empty template.
```bash
rm -rf public/* src/images/* src/pages/*
cp src/example.consts.ts src/consts.ts
```

3. Install dependencies.
```bash
npm install
```

4. Start the local development server/live preview.
```
npm run dev
```

5. Customize the site by altering `src/consts.ts` and adding pages to `src/pages/`.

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
- `accentColor` can be any valid [CSS color value](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Colors/Color_values) such as hex (`#FFF`),  RGB (`rgb(255, 255, 255)`), or using a named color (`white`).
- `icon` is set to `HomePageIcon`, which is an SVG that is imported at the top of the file. Change the path to change the icon. If you do not provide one, it will default to a little cat.

### Individual pages
Pages can be added as `.md` files in the `src/pages/` folder (or in subfolders inside `src/pages/`). The frontmatter (between `---` and `---`) can be used to customize the page, and everything below that is just Markdown (technically [GitHub Flavored Markdown](https://docs.astro.build/en/guides/markdown-content/)).

> [!NOTE]  
> To use custom HTML, create `.astro` page files instead of `.md` ones. (You can mix `.astro` and `.md`files, the site does not have to consist of just one or the other.)

#### Frontmatter
The frontmatter for `.md` files can be written in `YAML` (shown below) or `TOML`. In `.astro` files, the frontmatter must be written in `TypeScript`.

**Frontmatter example**
```markdown
---
layout: ../../layouts/ArticleLayout.astro
pageTitle: My Blog Post
topText: Text above the top line
---
# Markdown
Start writing your markdown below the line.
```

**Frontmatter options**
- `layout` is the most important part to include. This sets the template for the page and determines how it looks and is structured. The relative path to the layout depends on how deeply nested the file is in `src/pages/`. See [Available layouts](#available-layouts) for options.
- `pageTitle` sets the browser tab title (formatted as `Page Title | Site Title` using the `title` set in `src/consts.ts`). On non-home pages, this is also used as the `h1` heading displayed at the top of the page.
- `topText` sets the text visible at the top of the page (above the top colored line). If omitted, it defaults to the site title followed by clickable links to each parent folder in the page's URL path (e.g. `Site Title / Folder / Subfolder`).

#### Available layouts
- `HomeLayout.astro`
- `ArticleLayout.astro`
- `FolderLayout.astro`
- `BaseLayout.astro`