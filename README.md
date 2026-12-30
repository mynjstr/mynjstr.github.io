# Jester Carl C. Tiedra

[View the portfolio](https://mynjstr.github.io/) · [Experience](https://mynjstr.github.io/experience/) · [About and contact](https://mynjstr.github.io/about/) · [GitHub profile](https://github.com/mynjstr)

I’m a computer engineering student at the Polytechnic University of the Philippines. This site presents my software, network engineering, data analysis and applied AI projects. My [experience](https://mynjstr.github.io/experience/) includes a software quality assurance internship at Nexus Cloud IT Solutions.

## Interactive projects

| Case study | What to try |
| --- | --- |
| [CodeTunes](https://mynjstr.github.io/projects/codetunes/) | Remove a record from a linked list and compare stack and queue behavior |
| [Enterprise Network Architecture](https://mynjstr.github.io/projects/network/) | Replay a ping before and after a routing repair, then inspect the scalable network diagram, original Packet Tracer view and both floor plans |
| [NovaMart](https://mynjstr.github.io/projects/novamart/) | Adjust the age of a sample order and change the membership tier to test a return policy |
| [Chatbot Evaluation](https://mynjstr.github.io/projects/chatbot-evaluation/) | Change the details of a bug report and see which question the bot should ask next |
| [Customer Support Agent](https://mynjstr.github.io/projects/customer-support/) | Compare loyalty quotes with the redemption service available and unavailable |
| [Fragrance Ratings](https://mynjstr.github.io/projects/fragrance-ratings/) | Vary a sample threshold to see how it changes a ranking drawn from 24,063 fragrances |

The previews run in the browser. They demonstrate selected behaviors from the projects using representative inputs, test outcomes and aggregate analysis results. Each case study explains the original implementation and my role. Each GitHub link in the project list opens the public demo code for that example. Opening a case study preserves the demo choices for the current tab when session storage is available.

## Technology stack

| Layer | Technology | Responsibility |
| --- | --- | --- |
| Static site | Astro 7 | Generate HTML and individual project routes at build time |
| Content | Markdown, Astro content collections, Zod | Validate project metadata and render the case studies |
| Interaction | TypeScript 6 in strict mode | Implement the demos, gallery controls, motion settings and diagram viewer |
| Presentation | CSS, Web Animations API, View Transitions | Adapt the layout and animate navigation in supporting browsers |
| Verification | Astro Check and Playwright | Check types and exercise the production build in Chrome |
| Hosting | GitHub Pages | Serve the generated site over HTTPS |

The deployed site is static. Images and fonts are served from the same origin. The cloud tools described in individual projects are independent of the portfolio. The site has no API keys, database, analytics service or cloud inference calls.

## Architecture

| Path | Purpose |
| --- | --- |
| `src/content/projects/` | One Markdown document per case study |
| `src/content.config.ts` | Schema for project metadata |
| `src/projects.ts` | Shared gallery order |
| `src/pages/` | Home, Experience, About and generated project pages |
| `src/layouts/` and `src/components/` | Document shell, interactive previews and diagram viewer |
| `src/scripts/` and `src/styles/` | Browser behavior and visual design |
| `public/` | Licensed fonts, portrait, project screenshots and site icon |
| `tests/` | Browser tests and local preview setup |
| `docs/` | Generated GitHub Pages output |

Each project filename becomes its URL. Both the home gallery and the next-project link use the same collection. Ordinary links and the project index work without JavaScript. Visitors can use the arrow keys to browse, Enter to open a project and Escape to return. The site follows the operating system’s reduced-motion preference, including changes during a demonstration. Project pages keep the selected demo centered below the title. CodeTunes and the network project share a full-size image viewer with zoom, keyboard controls, focus restoration and browser history support.

## Local development

Use Node.js 24, npm and Google Chrome. The lockfile records the exact dependency versions.

```sh
git clone https://github.com/mynjstr/mynjstr.github.io.git
cd mynjstr.github.io
npm ci
npm run dev
```

Open the local URL printed by Astro. Run commands from the repository root.

| Command | Purpose |
| --- | --- |
| `npm run check` | Validate the content schema and check Astro and TypeScript files |
| `npm run build` | Regenerate the publishable files in `docs/` |
| `npm run preview` | Preview the most recent build locally |
| `npm test` | Test the built pages with a dedicated loopback server |
| `npm run verify` | Run the checks, build and browser suite in sequence |

The browser suite exercises the demos, input and navigation behavior, motion preferences, the small-screen touch layout and the site without JavaScript. It also checks asset loading with external requests blocked.

## Adding a project

1. Copy an existing Markdown file in `src/content/projects/` and give it a unique lowercase filename.
2. Set the order, title, field, context, contribution, technology list, summary and section heading. Describe the implementation and individual contribution in the body.
3. Build an interactive example in `src/components/previews/`. Register it by filename stem in `src/components/Preview.astro`, map the demo source file in `src/projects.ts` and add the neighboring gallery view to `src/components/SidePreview.astro`. Use local assets and record any sources in [CREDITS.md](CREDITS.md).
4. Add a Playwright test for the new interaction. Run `npm run verify` and check both the desktop and phone layouts. Review the generated files for private material.

## Publishing

GitHub Pages publishes the `/docs` directory on `main`. Run `npm run verify` before committing. Include the regenerated `docs/` files with the source changes, review the diff and push to `main`. GitHub Pages then updates the live site. Make changes in the source files because the build replaces generated output.

The default GitHub Pages domain is used with a public repository. The static files can also be served by another host at the domain root. Update `site` in `astro.config.mjs` before building for a different domain.

## Credits and project materials

See [CREDITS.md](CREDITS.md) for font licenses and project image attribution. This repository contains the public site and its demonstrations. The underlying application repositories, simulation file, group report, employer materials and personal references remain private.
