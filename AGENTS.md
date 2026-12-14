# Agent instructions

This repository is the Mintlify documentation site for the Astro packages of Ere Männistö. The site is served at https://docs.mannisto.io.

Run `mint instructions` (or `npx mint@latest instructions`) before a Mintlify task. It prints the current guidance for the CLI.

## The site

- `docs.json` holds the configuration. `navigation.products` has one product for each package.
- `index.mdx` is the home page. It links to the three packages.
- Each package has its own folder: `astro-i18n/`, `astro-masonry/` and `astro-metadata/`.
- The images are in `images/<package>/`. The logo is in `logo/`, and the favicon is `favicon.png`.

## The sources

The content comes from the package repositories. Read them, but do not edit them from this repository.

| Package | Repository | Local folder |
|---|---|---|
| `@mannisto/astro-i18n` | https://github.com/eremannisto/astro-i18n | `../astro-i18n` |
| `@mannisto/astro-masonry` | https://github.com/eremannisto/astro-masonry | `../astro-masonry` |
| `@mannisto/astro-metadata` | https://github.com/eremannisto/astro-metadata | `../astro-metadata` |

- The `README.md` and `CONTRIBUTING.md` of each package are the main sources.
- Check prop names, defaults, options and import paths against the `src/` folder of the package.
- Copy new images from the `docs/` folder of the package into `images/<package>/`.
- Do not invent features. If a fact is not in the sources, do not write it.

## Writing rules

Write in ASD-STE100 Simplified Technical English:

- Use only approved simple words with their approved meaning. Use one word for one meaning.
- Technical names and technical verbs are allowed, for example render, locale and middleware.
- Procedural sentences: max 20 words. Descriptive sentences: max 25 words.
- Write one instruction per sentence. Use the imperative for instructions.
- Use the active voice.
- Do not use -ing verb forms, except in technical names.
- Use simple tenses only: present, simple past and simple future.
- Use articles (a, an, the) where possible.
- Max 6 sentences per paragraph. Start with the most important information.
- Write warnings before the related instruction.
- Use full words, not abbreviations.
- Never use the middle dot as a divider between items. Use a comma, or separate the items with layout.
- Do not put an email address on the site.

## Pages

- Give each page a `title` and a `description` in the frontmatter. Do not put an H1 in the body.
- Add each new page to `navigation` in `docs.json`.
- Use root-relative links without an extension, for example `/astro-i18n/installation`.
- Give each code block a language, and a title where it helps, for example the file name.
- Use `<ResponseField>` or tables for props and options.

## Check the site

```bash
npx mint@latest validate
npx mint@latest broken-links
npx mint@latest dev
```
