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
| The downloads, all links, Discord | `src/constants/site.ts` |
| The questions and answers, on the page and for search engines | `src/constants/questions.ts` |
| The words of each part | `src/components/sections` |
| Title and description in search results | `index.html` |
| Where the spores are and how they move | `src/components/spores/colony.ts` |
| How a spore looks | `src/components/spores/shaders.ts` |
| The strand of spores in the footer | `growStrand` in `src/components/spores/colony.ts` |

**A new version of Phylum** needs no change here. Each build asks GitHub for the newest release that has all files, pre-releases included (`scripts/release.mjs`). A webhook of the Phylum repository starts a build at Vercel when a release is published.

## Vercel

Vercel finds all it needs in `vercel.json`, and builds the site again with every push to `main`. The address that search engines are told is in `scripts/prerender.mjs`.
