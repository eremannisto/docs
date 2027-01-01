# Ere Männistö documentation

The documentation site for the open source packages of Ere Männistö, built with [Mintlify](https://mintlify.com). The site is served at https://docs.mannisto.io.

| Package | npm | Source |
|---|---|---|
| astro-i18n | [@mannisto/astro-i18n](https://www.npmjs.com/package/@mannisto/astro-i18n) | [eremannisto/astro-i18n](https://github.com/eremannisto/astro-i18n) |
| astro-masonry | [@mannisto/astro-masonry](https://www.npmjs.com/package/@mannisto/astro-masonry) | [eremannisto/astro-masonry](https://github.com/eremannisto/astro-masonry) |
| astro-metadata | [@mannisto/astro-metadata](https://www.npmjs.com/package/@mannisto/astro-metadata) | [eremannisto/astro-metadata](https://github.com/eremannisto/astro-metadata) |

## Structure

- `docs.json`: the configuration and the navigation, with one product for each package.
- `index.mdx`: the home page, with the packages in groups, for example Astro.
- `<package>/`: the pages of each package, for example `astro-i18n/`. The folder name is the npm name without the scope.
- `images/<package>/`: the images of each package.
- `AGENTS.md`: the instructions for AI agents, with the writing rules.

## Add a package

1. Make the folder `<package>/` with at least `overview.mdx`, `quick-start.mdx` and `contributing.mdx`.
2. Put the images in `images/<package>/`.
3. Add a product to `navigation.products` in `docs.json`, with the GitHub and npm anchors.
4. Add a card to the correct group in `index.mdx`. If the group does not exist, add a new heading for it.
5. Add a row to the table in this file and in `AGENTS.md`.

Do not move or rename a package folder. The README files on npm and GitHub link to these URLs.

## Preview the site

Run this command in the root of the repository, where `docs.json` is:

```bash
npx mint@latest dev
```

Open the URL that the command shows. Mint uses port 3000, or the next free port when 3000 is in use.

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
