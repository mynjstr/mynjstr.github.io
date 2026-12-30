# Jester Carl C. Tiedra

[View the portfolio](https://mynjstr.github.io/) · [About](https://mynjstr.github.io/about/) · [GitHub profile](https://github.com/mynjstr)

A computer engineering portfolio covering network design, software development, data analysis, applied AI and quality assurance. Each case study describes the project and my contribution. The gallery supports touch, mouse and keyboard navigation. A text index gives visitors a direct link to every project.

## Selected work

| Case study | Focus |
| --- | --- |
| [Enterprise Network Architecture](https://mynjstr.github.io/projects/network/) | Documenting a two-floor office network and testing connectivity in Cisco Packet Tracer |
| [CodeTunes](https://mynjstr.github.io/projects/codetunes/) | Visualizing data structures and shortest paths with Python and Flask |
| [Fragrance Ratings](https://mynjstr.github.io/projects/fragrance-ratings/) | Measuring how minimum sample size affects a brand ranking |
| [NovaMart](https://mynjstr.github.io/projects/novamart/) | Coordinating specialist agents for a returns workflow |
| [Chatbot Evaluation](https://mynjstr.github.io/projects/chatbot-evaluation/) | Evaluating how a support chatbot handles incomplete bug reports |
| [Customer Support Agent](https://mynjstr.github.io/projects/customer-support/) | Integrating pricing and support tools in an Amazon Bedrock AgentCore lab |
| [Software QA Internship](https://mynjstr.github.io/projects/qa/) | Manual testing of a web application and defect reporting |

## Technology stack

| Layer | Technology | Responsibility |
| --- | --- | --- |
| Static site | Astro 7 | Generate HTML and individual project routes at build time |
| Content | Markdown, Astro content collections, Zod | Validate project metadata and render the case studies |
| Interaction | TypeScript 6 in strict mode | Handle dragging, keyboard input, motion settings and diagram inspection |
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
| `src/pages/` | Home, About and generated project pages |
| `src/layouts/` and `src/components/` | Document shell, covers and diagram viewer |
| `src/scripts/` and `src/styles/` | Browser behavior and visual design |
| `public/` | Fonts, licenses, photographs, diagrams and site icon |
| `tests/` | Browser tests and local preview setup |
| `docs/` | Generated GitHub Pages output |

Each project filename becomes its URL. Both the home gallery and the next-project link use the same collection. Ordinary links and the project index work without JavaScript. Visitors can use the arrow keys to browse, Enter to open a project and Escape to return. The motion control respects the operating system’s reduced-motion preference.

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

The browser suite covers project navigation, image loading with external requests blocked, gestures, history, keyboard control, touch layout, diagram magnification, reduced motion and navigation without JavaScript.

## Adding a project

1. Copy an existing Markdown file in `src/content/projects/` and give it a unique lowercase filename.
2. Set its order, title, discipline, project context and summary. Describe the work and individual contribution in the body.
3. Add a licensed WebP cover to `public/assets/images/`. Set its filename, dimensions and horizontal focal point in the front matter. Record the source in [CREDITS.md](CREDITS.md).
4. Run `npm run verify` and check both the desktop and phone layouts. Review the generated files for private material.

## Publishing

GitHub Pages publishes the `/docs` directory on `main`. Run `npm run verify` before committing. Include the regenerated `docs/` files with the source changes, review the diff and push to `main`. GitHub Pages then updates the live site. Make changes in the source files because the build replaces generated output.

The default GitHub Pages domain is used with a public repository. The static files can also be served by another host at the domain root. Update `site` in `astro.config.mjs` before building for a different domain.

## Credits and project materials

See [CREDITS.md](CREDITS.md) for photography, font licenses and diagram attribution. Case studies summarize academic, team and internship work. The public repository contains the portfolio implementation and selected illustrations. Private code, simulation files, internal reports and contact records are excluded.
