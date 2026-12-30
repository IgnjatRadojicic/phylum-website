# The website of Phylum

One page, written as plain HTML when it is built, so that it opens fast and search engines can read all of it. React, TypeScript, Tailwind CSS, and [OGL](https://github.com/oframe/ogl) for the spores.

```
npm ci
npm run dev       # shows each change at once
npm run build     # the finished page, in dist
npm run preview   # the finished page at http://localhost:4173
```

| What | Where |
|---|---|
| The version, the downloads, all links, Discord | `src/constants/site.ts` |
| The questions and answers, on the page and for search engines | `src/constants/questions.ts` |
| The words of each part | `src/components/sections` |
| Title and description in search results | `index.html` |
| Where the spores are and how they move | `src/components/spores/colony.ts` |
| How a spore looks | `src/components/spores/shaders.ts` |
| The strand of spores in the footer | `growStrand` in `src/components/spores/colony.ts` |

**With a new version of Phylum,** change `VERSION` in `src/constants/site.ts`.

## Vercel

Vercel finds all it needs in `vercel.json`. Set `SITE_URL` to the site's own address, such as `https://example.com`, once it has one. Without it, search engines are told the address that Vercel gives.
