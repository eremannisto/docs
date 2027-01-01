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
| `@mannisto/astro-i18n` | https://github.com/eremannisto/astro-i18n | `../astro-i18n-v4` (the docs show v4) |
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

## Page style

All pages use one style. Each page has one topic. A small part of a topic is an H2 on the topic page, not a page of its own. For example, the page Translations has the H2s Translation files, Placeholders and Plural forms. The H2s on the right side of the page are the table of contents.

- Mintlify shows the `description` under the title, so the description is the first sentence of the page. It says what the feature is and what it does.
- Do not repeat the description in the body. The body starts with the next fact: how it works, or when the reader needs it. Test: if you delete the first sentence of the body and lose nothing, delete it.
- Then show a clear setup example, and what it produces, for example the URLs or the HTML.
- Show the most common case first. Write short paragraphs around a code block, not long explanations.
- Take all examples from the example site. See "Examples" below.
- Do not explain Astro, npm or JSON. Assume that the reader knows them.
- A page has one topic. Each part of the topic is an H2, and a part of an H2 is an H3. The H2s are the table of contents, so the reader finds a part from it.
- Start an H2 with its first fact. Do not repeat the page description.
- Do not write "Next steps", "Related pages" or summary sections. Mintlify adds the links to the next page.
- Do not write "Added in 3.1" in guides. Put version facts on the migration page and in the reference.

## Examples

All examples on the site come from one example site: Acme Studio, a small design studio with a blog. Each guide uses this site, but each guide works alone. A guide does not need the changes of another guide. Each example shows one feature, in the place where a real site needs it.

### The example site

| Part | Value |
|---|---|
| Name and domain | Acme Studio, `https://example.com` |
| Languages | English (`en`, the default) and Finnish (`fi`). Astro Masonry and Astro Metadata use English only, except on their language pages |
| Pages | `index.astro`, `about.astro`, `privacy.astro`, `blog/index.astro`, `blog/[id].astro`, `404.astro` |
| Components | `src/layouts/Layout.astro`, `Header.astro` (the navigation and the language switcher), `Footer.astro` (with `Newsletter.tsx` or `Newsletter.vue`, a form), `PostCard.astro` (the card of a post) |
| Blog posts | The content collection `blog`. Each post has `title`, `description`, `date`, `author` and `cover` (an Astro `image()`). Use `post.id` in URLs |
| Post count | The blog has 12 posts. The blog page shows 6 first |
| URLs | No trailing slash, for example `/about` and `/fi/about` |
| Example post | "Designing for small screens", by Anna, on 12 March 2026, with the description "Five rules for layouts that work on a phone." The id is `designing-for-small-screens`. It exists only in English |
| Assets | `src/assets/logo.svg` (the favicon source), `public/logo.png` (the logo for structured data), `public/og.jpg` (the social image) |
| Social | The X handle `@acmestudio` |

Use only these translation keys. Add a key to this table before a page uses it.

| Key | English | Finnish |
|---|---|---|
| `nav.home`, `nav.about`, `nav.blog` | Home, About, Blog | Etusivu, Meistä, Blogi |
| `home.title` | Welcome to Acme Studio | Tervetuloa Acme Studioon |
| `home.intro` | We design websites for small companies. | Suunnittelemme verkkosivuja pienille yrityksille. |
| `about.title` | About us | Meistä |
| `blog.posts.one`, `blog.posts.other` | `{{count}} post`, `{{count}} posts` | `{{count}} kirjoitus`, `{{count}} kirjoitusta` |
| `post.author` | `Written by {{name}}` | `Kirjoittanut {{name}}` |
| `newsletter.label`, `newsletter.submit` | Email, Subscribe | Sähköposti, Tilaa |

### One feature in each example

- Show one feature in each code block. Do not mix translations, plural forms and formatting in one example.
- Put each example in the place where a real site needs it:

| Feature | Place on the example site |
|---|---|
| Routing | The about page and its URLs, `/about` and `/fi/about` |
| Leave out the language | `privacy.astro`, which has one language |
| Middleware | A header on all pages |
| Translations | The navigation in `Header.astro` |
| Placeholders | The author line of a post |
| Plural forms | The number of posts on the blog page |
| React or Vue | The `Newsletter` form, which gets its text as props |
| Formatting | The date of a post, with `dateStyle: "long"` |
| Language switcher | `Header.astro` |
| Language detection | A Finnish visitor who opens `/` |
| 404 page | `404.astro` |
| SEO | The `<head>` in `Layout.astro` |
| Link only some languages | The example post, which exists only in English |
| Sitemap | `astro.config.ts` |
| TypeScript | The `nav.*` keys in `Header.astro` |
| Masonry | The post cards on the blog page, newest first |
| Masonry updates | A "Load more" button that adds the next 6 posts, a "Posts by Anna" filter that removes the other cards, and a "Sort by title" button |
| Metadata | The `<head>` of the about page and of a post |
| Favicons and manifest | `src/assets/logo.svg` |
| Structured data | The example post as an `Article` with the breadcrumbs Home, Blog and the post, the about page as an `AboutPage`, and the studio as an `Organization` |
| AI crawlers | `astro.config.ts` |
| Checks | "Acme Studio" in each title |

- Add a value to the tables first, then use it. Do not use a cart, a shop, a price, a job ad, an event or a name such as `foo` or `hello`.
- Use one word for one thing: a `{{name}}` in a translation is a "placeholder".
- Do not add comments to code examples. Show only the code that the example needs. Do not show missing code with a comment or with `...`.
- Make a value explain itself, for example `maxAge: 60 * 60 * 24 * 30`, in place of a comment.
- Write a value that the reader must change in upper case, for example `YOUR_API_KEY`.

### The page types

| Page | Code |
|---|---|
| Overview | The `description` says what the package is. Then the banner and two H2s: What it does (with a small table or tree that shows the result, and cards to the feature groups), Where it works. Max one `<Warning>`. A card to the quick start |
| Quick start | Install and configure, in `<Steps>`. Show the options that most sites need in a table at the config step, so that most readers need no other page |
| Guide | Each H2 shows one change to the example site. Show only the changed file |
| Reference | One short example for each item, only when the type does not show the use |

### Results

- When the reader must see a result, put a short English comment at the end of the line, for example `<p>{t("post.author", { name: "Anna" })}</p> <!-- Written by Anna -->`. Never put a comment on its own line above the code.
- Show a result of more than one line, for example the tags in the `<head>`, in a separate code block with the title `Output`, after the code.
- Show a URL result with both languages at the end of the line, for example `<!-- /about, /fi/about -->`.
- Show Finnish only when the format changes. For example, the date is `March 12, 2026` in English and `12. maaliskuuta 2026` in Finnish.

## Title, description and headings

Each layer of a page has one job. Do not repeat a layer in the next layer.

| Layer | Job | Example |
|---|---|---|
| `title` | The topic, as a noun of 1 to 3 words | "Translations" |
| `description` | Google shows it in search results, so write plain text for a reader who does not know the package. First sentence: what the topic does, in general words. Second sentence: how the package handles it, or what the page lists. 120 to 180 characters. Facts only: no selling, no benefits, no hooks. No code names, function names, file names or backticks, because search results show them as plain text and translations can break them. Do not start a sentence with a package name: on the overview, write the full name first, for example "Astro Internationalization (astro-i18n)", and on other pages write "The package". Never an instruction such as "Add…" or "Make…". The body does not repeat it | "Translations show the text of a page in the language of the visitor. Each language keeps its text in its own file, and each page gets the text of its language." |
| H2 | One part of the topic, as a noun of 1 to 3 words | "Placeholders" |
| H3 | One task inside the part, in the imperative, 2 to 5 words | "Use another folder" |
| Body | Code, a table or Steps, with max one sentence around each | |

- Start an H3 for a special case with one sentence that gives the situation, for example "Some pages exist in only some of the languages." Then the reader knows when the section is necessary. Use a common example, or no example. Do not use an unusual example to make the situation specific.
- Use H3 only inside an H2, never directly after the description.
- Do not start the description with "Learn" or "An introduction to".
- Do not use the title words again in the headings. On the "Translations" page, write "Placeholders", not "Translation placeholders".
- A reference page has no task headings. It has one H2 for each group of options or methods. Each item is an `<Option>` from `/snippets/option.jsx`, for example `<Option name="translations" type="string" default="src/translations" since="4.0">`, with the text inside. It renders three columns: the name, the type and default, and the text. Show the properties of an object as a table after the `</Option>`. Do not use `<ResponseField>` or `<Field>`.

## Plain language

- This is documentation, not marketing. Write clearly and professionally. Only the overview can sell the package a little.
- Do not use jargon when a plain word works. Explain a technical term the first time a page uses it, or link to the page that explains it.
- Do not repeat long option names in tables and lists. Write "on" and "off", and explain them one time, for example: "**On** (`true`): all languages have their code in the URL."

## Visual elements

Use a component in place of text when one fits:

| Content | Component |
|---|---|
| Steps in a sequence | `<Steps>` |
| A file structure | `<Tree>` inside a `<Frame>`, for the grey panel |
| Two or more variants, for example static and server | `<Tabs>` or `<CodeGroup>` |
| Options with a value each | A table |
| Props, options or methods in the reference | `<Option>` from `/snippets/option.jsx`, in three columns |
| Links to other pages | `<Columns>` with `<Card>` |
| A risk: a broken build, lost data or a security problem | `<Warning>` |
| A fact that is not ordinary, for example a required file or an unusual default | `<Note>` (blue), one or two sentences. Do not use `<Info>` or `<Tip>`: Info has a grey style in this theme, and Tip does not render |

- Do not write a paragraph to explain an unusual fact. Put the fact in a short `<Note>`, or in a `<Warning>` when it is a risk. Do not explain ordinary behaviour.
- Put a `<Note>` below the code that it is about. Put a `<Warning>` before the code or the step that has the risk.
- In `<Steps>`, use `<Note>` only to explain why a step is necessary. Do not mark a step as required, because all steps are required.
- Write an object with two or more properties over several lines, one property on each line. Write an array of objects and a chain of calls over several lines too.
- Give each code block a language and a title. Use the full path only when the place of the file is important: the config (`astro.config.ts`), a route (`src/pages/404.astro`, `src/pages/[locale]/about.astro`) or a special file (`src/middleware.ts`). Else use only the file name, for example `Layout.astro`, `Navigation.astro` or `en.json`. When a tree or a step title already shows the folder, use only the file name. Show the full path of a file one time on a page at most.
- Show each install or run command for the reader in a `<CodeGroup>` with 4 tabs: npm, pnpm, yarn and bun, in this sequence. Give each tab its icon, for example `icon="/images/icons/npm.svg"`. The contributing pages use only pnpm, because the repositories use pnpm.

## Titles and navigation

- All packages use one group order: Get started, then the feature groups by importance, then Reference, then Resources. For Astro Internationalization: Get started, Guides, Reference, Resources.
- Use 4 groups: Get started, Guides, Reference and Resources.
- Keep the sidebar short. Get started has Overview and Quick start. Guides has one page for each topic, for example Routing and Translations. Resources has Migration (all versions on one page) and Contributing.
- Give an icon (from the Lucide set) only to the pages of Get started and Resources. The Guides and Reference pages have no icon.

- Use a short noun as the title, 1 to 3 words: "Translations", "404 page", "Language switcher". Do not use a `sidebarTitle`.
- Use sentence case. Write code names exactly as in the code.
- Put the pages of Get started, Guides and Resources in the package folder, for example `astro-i18n/routing.mdx`. Put the reference pages in `reference/`.
- Use simple page titles that a reader knows, for example "404 page", "Sitemap", "Plural forms". Do not invent terms.
- Get started has "Overview" and "Quick start". Quick start contains all required steps, so a reader who follows it has a site that works.
- Call each package by its name from the README, for example "Astro Internationalization". Use the npm name, for example `@mannisto/astro-i18n`, only in code, imports and install commands.
- Use the word "language" for the reader, and "locale" for the API and the config.

## README files

The README of each package has the banner, the badges, one sentence about the package, Install, a short Usage, Documentation, Contributing and License. The Documentation section has one line only: `Read the full documentation [here](https://docs.mannisto.io/<package>).` Do not list docs pages in a README.

## Pages

- Give each page a `title` and a `description` in the frontmatter. Do not put an H1 in the body.
- Add each new page to `navigation` in `docs.json`. Add a redirect in `docs.json` when a page moves.
- Link an option, component or method to its page the first time a page names it. Do not explain it again; the linked page does that.
- Use root-relative links without an extension, for example `/astro-i18n/quick-start`.

## Check the site

```bash
npx mint@latest validate
npx mint@latest broken-links
npx mint@latest dev
```
