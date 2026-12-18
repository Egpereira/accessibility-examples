# Accessibility examples

[![Netlify Status](https://api.netlify.com/api/v1/badges/4570b556-62c2-4488-b132-ae10dc6f5a1d/deploy-status)](https://app.netlify.com/projects/accessibility-examples/deploys)

Working examples of web patterns, accessible and not, made for accessibility mentorships and open to anyone learning or teaching web accessibility. Each example is a page you can use with a keyboard, a screen reader or zoom, and ends with steps for testing it and the WCAG success criteria it relates to.

Some examples are **inaccessible on purpose**, to show a barrier and how to find it. The home page marks them, and their pages open with an "Intentionally inaccessible" box naming the sections not to copy.

The site is live at **[accessibility-examples.netlify.app](https://accessibility-examples.netlify.app)**, in English and Brazilian Portuguese.

## Examples

| Example                                                                                                | What it teaches                                                                                         | WCAG                                                   | Broken on purpose      |
| ------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ | ---------------------- |
| [Links](https://accessibility-examples.netlify.app/elements/link/)                                     | Why a real `<a href>` beats a link faked with other elements, for keyboard and screen reader users      | 2.1.1, 2.4.7, 4.1.2                                    | Yes                    |
| [Semantic HTML examples](https://accessibility-examples.netlify.app/semantic-html/)                    | What native elements give for free, and how CSS can take list semantics away                            | 1.3.1, 4.1.2                                           | No                     |
| [Heading levels in reusable components](https://accessibility-examples.netlify.app/elements/headings/) | Three ways to give a reusable component the right heading level: a prop, `aria-level` and React Context | 1.3.1, 2.4.1, 2.4.6                                    | No                     |
| [Navigation example](https://accessibility-examples.netlify.app/elements/navigation/)                  | Named navigation landmarks, a breadcrumb, and marking the current page                                  | 1.3.1, 2.4.1, 2.4.8                                    | No                     |
| [Hiding techniques](https://accessibility-examples.netlify.app/hiding-techniques/)                     | CSS, HTML and ARIA ways to hide content, and who each one hides it from                                 | 2.4.3, 2.4.7, 4.1.2                                    | Yes                    |
| [Custom checkbox](https://accessibility-examples.netlify.app/elements/custom-checkbox/)                | Styling a checkbox while keeping the native input's keyboard, focus and screen reader support           | 1.4.11, 2.1.1, 2.4.7, 4.1.2                            | No                     |
| [Accessible names and descriptions](https://accessibility-examples.netlify.app/accessible-names/)      | Where an element's name and description come from, which source wins, and naming icon buttons           | 1.1.1, 1.3.1, 2.4.4, 2.5.3, 3.3.2, 4.1.2               | No                     |
| [Accessibility testing demo](https://accessibility-examples.netlify.app/accessibility-testing/)        | Eight common barriers, and which ones automated tools catch                                             | 1.1.1, 1.3.1, 1.4.1, 1.4.3, 2.4.4, 2.4.7, 3.3.2, 4.1.2 | Yes                    |
| [Why web accessibility can be hard](https://accessibility-examples.netlify.app/recipe/)                | Two recipe pages built from the same brief: both score 100 in Lighthouse, only one works for everyone   | 1.1.1, 1.3.1, 2.1.1, 4.1.2                             | One of the two results |

## How it's built

[Astro](https://astro.build) builds a static site, with [React](https://react.dev) for the examples that need their own logic and [Tailwind CSS](https://tailwindcss.com) for styles. The text is set in Atkinson Hyperlegible Next and Mono, served by the site itself.

- **Two languages**: each page is one template, with its text in a dictionary per language, so the example markup exists once. English pages live at `/`, Portuguese ones at `/pt-br/`.
- **Light and dark themes**: the header's toggle switches between them, and without a choice the site follows the operating system.
- **Tests**: unit tests check each example's behaviour the way assistive technology finds it, by role and name. Browser tests run [axe](https://github.com/dequelabs/axe-core) on every page, in both languages and themes, and expect exactly the barriers each inaccessible example teaches.

[CONTRIBUTING.md](CONTRIBUTING.md) explains how pages, dictionaries and tests fit together, and how to add an example.

## Setup

You need the Node version in [.nvmrc](.nvmrc) and the pnpm version in `package.json` (`packageManager`). Then, from the project's root:

```sh
pnpm install
pnpm exec playwright install chromium   # once, for the browser tests
pnpm dev                                # http://localhost:4321
```

| Command           | Action                                                    |
| ----------------- | --------------------------------------------------------- |
| `pnpm dev`        | Start the dev server at `localhost:4321`                  |
| `pnpm build`      | Type-check and build the site into `dist/`                |
| `pnpm preview`    | Serve the built site                                      |
| `pnpm lint`       | Check formatting, lint and accessibility rules with Biome |
| `pnpm lint:fix`   | Apply Biome's safe fixes and formatting                   |
| `pnpm format`     | Format the code                                           |
| `pnpm typecheck`  | Type-check with `astro check`                             |
| `pnpm test`       | Run the unit tests once                                   |
| `pnpm test:watch` | Run the unit tests on every change                        |
| `pnpm test:e2e`   | Build, then run the browser and axe tests                 |

## Deploys

The live site deploys from the `production` branch, in releases. Changes merged into `main` show first on the staging site at [main--accessibility-examples.netlify.app](https://main--accessibility-examples.netlify.app), and every pull request gets a deploy preview.

## Privacy

The live site counts page views with [GoatCounter](https://www.goatcounter.com), without cookies or any other storage in your browser. For each view it records the page's path, the referring site, the browser and operating system, the screen width, the language and the country. It doesn't store IP addresses or full user-agent strings: visits are linked by a random ID kept in memory for up to 8 hours. The staging site, deploy previews and local builds count nothing.

## License

Code and content are under the [MIT License](LICENSE).

Many examples are adapted from work shared by others in the accessibility community; anything copied without changes stays under its original license. If you recognize your work and would like it credited or removed, please [open an issue](https://github.com/Egpereira/accessibility-examples/issues).

The _Modern CSS_ book cover (`src/assets/modern-css-book.jpg`) belongs to its rights holders and is not covered by this license.
