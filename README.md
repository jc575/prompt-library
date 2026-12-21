# JC | Prompts

A personal prompt library with a Second Brain section for design work. Live at https://prompt-library-amber.vercel.app/.

| Section | Address | What it is |
| --- | --- | --- |
| Library | [`/`](https://prompt-library-amber.vercel.app/) | Prompts by category, with search, copy and save. Includes the Second Brain prompts |
| Generator | [`/?tab=generator`](https://prompt-library-amber.vercel.app/?tab=generator) | Builds a prompt from a few answers |
| Saved | [`/?tab=saved`](https://prompt-library-amber.vercel.app/?tab=saved) | Everything you saved, in this browser only |
| Story | [`/story`](https://prompt-library-amber.vercel.app/story) | Where the library came from and the decisions behind it |
| Second Brain | [`/kit`](https://prompt-library-amber.vercel.app/kit) | The Second Brain Kit: onboarding, a 12 step project journey, templates, skills, prompts and a worked example |

## Where the Second Brain content comes from

This site does not hold the kit. The kit is written once, in [design-system-ai-demo/kit](https://github.com/jc575/design-system-ai-demo/tree/main/kit), and its build publishes [`kit-data.json`](https://design-system-ai-demo.vercel.app/kit/kit-data.json). [`lib/kit.ts`](lib/kit.ts) reads that file, cached for an hour, and the pages in [`app/kit/`](app/kit/) render it in this site's design. A template fixed in the kit shows up here, in the [offline hub](https://design-system-ai-demo.vercel.app/kit/) and in the ZIP, with nothing copied.

If the demo site cannot be reached, the Second Brain pages say so, and the rest of the site keeps working.

To build against a local copy of the kit: `KIT_DATA_URL=http://127.0.0.1:8767/kit-data.json npm run build`.

## How it connects

Every page ends with the same strip of links as the rest of the ecosystem: the [map](https://design-system-ai-demo.vercel.app/map/), the portfolio, Storybook, Figma, GitHub and the private Notion. [`lib/ecosystem.ts`](lib/ecosystem.ts) reads them from [`ecosystem.json`](https://github.com/jc575/design-system-ai-demo/blob/main/ecosystem/ecosystem.json), so an address is changed once.

## Run it

```bash
npm install
npm run dev
```
