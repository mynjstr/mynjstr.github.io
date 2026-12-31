# Jester Carl C. Tiedra

[Projects](https://mynjstr.github.io/) · [Experience](https://mynjstr.github.io/experience/) · [About and contact](https://mynjstr.github.io/about/)

I study computer engineering at the Polytechnic University of the Philippines. I worked as a software QA intern at Nexus Cloud IT Solutions, where I tested how the company website handled input and exchanged data with the server.

I built this site so someone reading my résumé could try the work. For example, I can describe a missing return route in a sentence, but it’s easier to see the problem when a packet reaches the server and the reply never makes it back.

## Projects

| Case study | What to try |
| --- | --- |
| [CodeTunes](https://mynjstr.github.io/projects/codetunes/) | Remove a record from a linked list and compare stack and queue behavior |
| [Enterprise Network Architecture](https://mynjstr.github.io/projects/network/) | Replay a ping before and after a routing repair, then inspect the scalable network diagram, original Packet Tracer view and both floor plans |
| [NovaMart](https://mynjstr.github.io/projects/novamart/) | Adjust the age of a sample order and change the membership tier to test a return policy |
| [Chatbot Evaluation](https://mynjstr.github.io/projects/chatbot-evaluation/) | Change the details of a bug report and see which question the bot should ask next |
| [Customer Support Agent](https://mynjstr.github.io/projects/customer-support/) | Compare loyalty quotes with the redemption service available and unavailable |
| [Fragrance Ratings](https://mynjstr.github.io/projects/fragrance-ratings/) | Vary a sample threshold to see how it changes a ranking drawn from 24,063 fragrances |

I wrote small TypeScript demos for the site. The GitHub links on each page open the source for that demo. The original projects use different tools, from Flask to Cisco Packet Tracer. I use local examples and recorded results here so visitors can explore them without an account or a cloud connection.

## How I built the site

I use **Astro and TypeScript** to build a static site. Each [project file](src/content/projects/) contains my contribution, the tools I used and a finding from the work. A [Zod schema](src/content.config.ts) checks those fields at build time. I use the same collection for the gallery, index and individual project pages.

I wrote the layouts in CSS and used SVG for the diagrams. The gallery responds to dragging, the arrow keys and touch. I use the Web Animations API to show changes in the demos and browser view transitions to move between pages. The site follows the device’s reduced motion setting. The project index and case studies work with JavaScript disabled.

I keep the fonts, photos and diagrams in [public](public/). [Credits](CREDITS.md) covers their sources and licenses.

## Local development

I use Node.js 24, npm and Chrome. I start a fresh checkout with these commands.

```sh
git clone https://github.com/mynjstr/mynjstr.github.io.git
cd mynjstr.github.io
npm ci
npm run dev
```

Astro prints the local address. To inspect the production build, I run `npm run build` followed by `npm run preview`.

## Adding work

I start with a Markdown file in [src/content/projects](src/content/projects/). The filename becomes the project URL. I add the interactive example to [previews](src/components/previews/), register it in [Preview.astro](src/components/Preview.astro) and add a small illustration to [SidePreview.astro](src/components/SidePreview.astro). I map the GitHub link to the demo’s source in [projects.ts](src/projects.ts).

Before publishing, I run `npm run verify`. It checks the Astro and TypeScript files, rebuilds the site and runs my [Playwright tests](tests/portfolio.spec.ts). I check the gallery on a phone-sized screen, try the keyboard controls, and test what happens when I open an image and use the browser’s Back button.

## Deployment

I publish [mynjstr.github.io](https://mynjstr.github.io/) through GitHub Pages. GitHub serves `docs/` from the `main` branch. I commit the rebuilt files with my source changes because each build replaces that folder. I keep the original team report, simulator file, private repositories and employer material out of this repository.
