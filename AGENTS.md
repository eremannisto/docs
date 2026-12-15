# Agent instructions

This repository is the Mintlify documentation site for the open source packages of Ere Männistö. The site is served at https://docs.mannisto.io.

Run `mint instructions` (or `npx mint@latest instructions`) before a Mintlify task. It prints the current guidance for the CLI.

## The site

- `docs.json` holds the configuration. `navigation.products` has one product for each package.
- `index.mdx` is the home page. It shows a card for each package, in groups, for example Astro.
- Each package has its own folder, with the npm name without the scope, for example `astro-i18n/`.
- Do not move or rename a package folder. The README files on npm and GitHub link to these URLs.
- To add a package, follow the steps in `README.md`.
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

## Page types and titles

Each page has one type. The type sets the title form and the place in the navigation.

| Type | Purpose | Title form | Examples |
|---|---|---|---|
| Start | The first steps | A plain noun | Overview, Installation |
| Task | Help the reader do one thing | An imperative verb and the result | Add a language switcher, Translate the text |
| Concept | Explain how something works | A noun phrase, or "How … works" | How routing works, URL structure |
| Reference | List all options, props or methods | The exact name in the code, or a plain noun | Configuration, `Locale`, Components |
| More | Upgrades and the project | A fixed name | Migrate from v2, Contributing |

Rules for titles and headings:

- Use sentence case. Write the code names exactly as in the code, in backticks in headings.
- Write a task title from the view of the reader: "Add a 404 page", not "404 page".
- Use the words of the reader. Say "language" in task titles. Use "locale" for the API and the config.
- Make a title specific. A reader must know the content of the page from the title alone.
- Do not use "Good to know", "Notes", "Misc" or "Details". Put each item on the page of its topic.
- Do not use -ing verb forms in titles, for example "Adding pages". Use "Add pages".
- Keep a title short, max about 6 words. The `description` holds the rest.
- In a task page, use H2 headings for the steps or the variants, also as tasks: "Remove an item".
- In a reference page, use one H2 heading for each method, component or type, with its exact name. List the options or props of one item as `<ResponseField>` entries under its H2.
- Give each page a `sidebarTitle` only when the title is too long for the sidebar.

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
