# Männistö packages documentation

The documentation site for the Astro packages of Ere Männistö, built with [Mintlify](https://mintlify.com). The site is served at https://docs.mannisto.io.

| Package | npm | Source |
|---|---|---|
| astro-i18n | [@mannisto/astro-i18n](https://www.npmjs.com/package/@mannisto/astro-i18n) | [eremannisto/astro-i18n](https://github.com/eremannisto/astro-i18n) |
| astro-masonry | [@mannisto/astro-masonry](https://www.npmjs.com/package/@mannisto/astro-masonry) | [eremannisto/astro-masonry](https://github.com/eremannisto/astro-masonry) |
| astro-metadata | [@mannisto/astro-metadata](https://www.npmjs.com/package/@mannisto/astro-metadata) | [eremannisto/astro-metadata](https://github.com/eremannisto/astro-metadata) |

## Structure

- `docs.json`: the configuration and the navigation, with one product for each package.
- `index.mdx`: the home page.
- `astro-i18n/`, `astro-masonry/`, `astro-metadata/`: the pages of each package.
- `images/`: the images of each package.
- `AGENTS.md`: the instructions for AI agents, with the writing rules.

## Preview the site

Run this command in the root of the repository, where `docs.json` is:

```bash
npx mint@latest dev
```

Open http://localhost:3000. To use another port, add `--port 3333`.

## Check the site

Check the configuration and the pages:

```bash
npx mint@latest validate
```

Check the links between the pages:

```bash
npx mint@latest broken-links
```

## License

MIT
