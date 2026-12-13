# Sahil Kumar — portfolio

A one-page portfolio. An illustrated character sits at the top, then falls
through the page as you scroll, past the about, work and experience sections,
and lands in the footer. The CV is linked from the nav and the footer.

**Stack:** Next.js (app router), React, TypeScript, plain CSS. No backend, no
database, no tracking.

**Run it locally:**

```bash
npm install
npm run dev
```

Then open http://localhost:3000. `npm run build` produces the production build.

**Content:** `content/portfolio.ts` holds the copy, links and project data.
Artwork and the CV live in `public/`.

**Credit:** the design, layout and scroll motion are Aswin Panengal's
[Sky Portfolio](https://github.com/aswin-panengal/sky-portfolio). The content
and the character artwork are Sahil's.
