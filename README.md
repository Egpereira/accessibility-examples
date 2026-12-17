# Accessibility Examples

[![Netlify Status](https://api.netlify.com/api/v1/badges/4570b556-62c2-4488-b132-ae10dc6f5a1d/deploy-status)](https://app.netlify.com/projects/accessibility-examples/deploys)

A list of accessible examples for learning and testing purposes.

The site is live at **[accessibility-examples.netlify.app](https://accessibility-examples.netlify.app)**. It deploys from the `production` branch, in releases. Changes merged into `main` can be seen first at [main--accessibility-examples.netlify.app](https://main--accessibility-examples.netlify.app), and every pull request gets a deploy preview.

## Commands

All commands are run from the root of the project, from a terminal:

| Command                    | Action                                           |
| :------------------------- | :----------------------------------------------- |
| `pnpm install`             | Installs dependencies                            |
| `pnpm run dev`             | Starts local dev server at `localhost:4321`      |
| `pnpm run build`           | Build your production site to `./dist/`          |
| `pnpm run preview`         | Preview your build locally, before deploying     |
| `pnpm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `pnpm run astro -- --help` | Get help using the Astro CLI                     |
| `pnpm run lint`            | Check formatting, lint and accessibility rules   |
| `pnpm run lint:fix`        | Apply Biome's safe fixes and formatting          |
| `pnpm run format`          | Format your code                                 |
| `pnpm run typecheck`       | Type-check with `astro check`                    |
| `pnpm run test`            | Run the unit tests once                          |
| `pnpm run test:watch`      | Run the unit tests on every change               |
| `pnpm run test:e2e`        | Build, then run the browser and axe tests        |

The browser tests use Playwright's Chromium. Install it once with `pnpm exec playwright install chromium`.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for how to propose an example and how changes are made.

## Privacy

The live site counts page views with [GoatCounter](https://www.goatcounter.com), without cookies or any other storage in your browser. For each view it records the page's path, the referring site, the browser and operating system, the screen width, the language and the country. It doesn't store IP addresses or full user-agent strings: visits are linked by a random ID kept in memory for up to 8 hours. The staging site, deploy previews and local builds count nothing.

## License

Code and content are under the [MIT License](LICENSE).

Many examples are adapted from work shared by others in the accessibility community; anything copied without changes stays under its original license. If you recognize your work and would like it credited or removed, please [open an issue](https://github.com/Egpereira/accessibility-examples/issues).

The _Modern CSS_ book cover (`src/assets/modern-css-book.jpg`) belongs to its rights holders and is not covered by this license.
