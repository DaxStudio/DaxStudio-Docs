# DaxStudio-Docs

[![Deploy to GitHub Pages](https://github.com/DaxStudio/DaxStudio-Docs/actions/workflows/deploy.yml/badge.svg)](https://github.com/DaxStudio/DaxStudio-Docs/actions/workflows/deploy.yml) [![Test deployment](https://github.com/DaxStudio/DaxStudio-Docs/actions/workflows/test-deploy.yml/badge.svg)](https://github.com/DaxStudio/DaxStudio-Docs/actions/workflows/test-deploy.yml)

This website is built using [Docusaurus 2](https://docusaurus.io/), a modern static website generator. It creates the content for [daxstudio.org](https://daxstudio.org)

### Installation

```
npm ci
```

The `serialize-javascript` override pins a patched version for Docusaurus's
transitive build dependencies (Dependabot alerts #89, #121, and #214). Keep it
until those dependencies require a patched version themselves. When changing
the override, regenerate `package-lock.json` and run `npm ci`, `npm audit`,
`npm run typecheck`, and `npm run build`.

### Local Development

```
npm run start
```

This command starts a local development server and opens up a browser window. Most changes are reflected live without having to restart the server.

Run `npm run typecheck` to check TypeScript independently of the Docusaurus
build. JSX element types use `React.JSX.Element` for React 19 compatibility.
The type-check configuration targets ES2015 to support iteration over `Map`;
Docusaurus controls browser transpilation.

### Build

```
npm run build
```

This command generates static content into the `build` directory and can be served using any static contents hosting service.

Release notes use a shared Markdown renderer that links GitHub issue references
(including legacy `<Issue id="..."/>` tags) and displays other raw HTML as literal
text. Run its regression tests with Node 24 or newer:

```
node --test tests/renderReleaseNotes.test.mjs
```

The `/launch/` page invokes `daxstudio://` with the original query string after
client rendering, then navigates to the homepage. Test the navigation sequence
without opening the desktop application:

```
node --test tests/launch-page.test.mjs
```

Font Awesome's React wrapper uses version 3 with the existing version 6 icons.
Check the download and external-link SVGs with:

```
node --test tests/fontawesome.test.mjs
```

### Deployment

This site is automatically deployed using github actions when a commit to the `main` branch is done.