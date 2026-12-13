# Sahil portfolio port - status

Source: https://github.com/aswin-panengal/sky-portfolio (public). Ported into this project.
Live reference: https://sky-portfolio-six.vercel.app/

## Done
- Full source copied; structure, components, GSAP choreography, navbar, fonts, Dino footer unchanged.
- content/portfolio.ts: Sahil Kumar, sahilynot@gmail.com, github sahilynot, LinkedIn, projects AnnMitra/HireLoom/TrueProof, experience Jabsz Studios / VegaH LLC / HIT Kolkata (CGPA 8.5).
- Hero: SAHIL letters, role "Full Stack Developer". About paragraph in his voice. Page title "Sahil Kumar - Portfolio".
- All image paths renamed aswin-* -> sahil-*.
- Credit line in footer linking to Aswin's repo, plus .credit-line CSS in globals.css.
- skillIcons in experience-route.tsx extended with Supabase, Razorpay, AI (build required them).
- Fonts copied from the repo (OFL): public/fonts/archivo-black.woff2, instrument-sans.woff2 + license texts.
- Project cards: AnnMitra + HireLoom captured from their live sites; Zoom Out uses the signed-in screenshot Sahil sent, fitted to the card ratio (1240x800) with a background fill, nothing cropped. All three stored as .jpg (webp variants did not paint in headless Chrome; JPEG fixed it). TrueProof replaced by Zoom Out.
- npm install clean. `npx next build` passes: compiled, TypeScript clean, 4 static routes.

## Placeholders still in place (all generated tiles, no third-party art)
- public/images/sahil-*.webp : nine pose slots + sahil-seated.webp + sahil-empty-chair.webp
- public/images/sky-cloud-bank.webp, sky-cloud-wisp.webp
- public/images/projects/trueproof.webp

## Not done
- Real pose art (waiting on the image pipeline decision).
- Deploy / preview URL. Nothing has been pushed to his repo.

## 2026-12-13 12:31 — render + project card image fixes
- Full-page capture method: measure document height via CDP Page.getLayoutMetrics (5411px at 1440 wide), then one Page.captureScreenshot with captureBeyondViewport. Guessing a 16000px window caused the earlier repeated-hero artifact. Do not use a fixed tall window again.
- Bug fixed: Zoom Out card image never loaded. (a) Next image optimizer returned 400 for width 1240; added 1240 to next.config.ts images.imageSizes. (b) lazy loading never fired for the third card; all three project images now `unoptimized loading="eager"` in components/work/project-postcards.tsx.
- Sent to parent: portfolio-full-1440.jpg (1440x5411) + two 2705px sections.
- Still placeholders: hero standing figure (covers H/I of SAHIL by design), story-section poses and clouds. Image work held by parent.

## 2026-12-13 12:37 — reveal-aware capture
- Full-page static capture showed empty Experience/contact: copy uses CSS `animation-timeline: view()` and headings gate on IntersectionObserver `data-text-seen`; a scroll-0 full-height paint leaves them at entry state, and offscreen blocks are skipped by content-visibility.
- Scroll-and-stitch captures are unstable (different rows paint in different runs). Do not use them as a check.
- Working method (/tmp/settle3.js): scroll the whole page once, then settle every reveal to its end state (opacity 1, no transform/animation), force `content-visibility: visible`, pin `.site-header` absolute and hide `.skip-link`, then one Page.captureScreenshot with captureBeyondViewport. Page height 5411 at 1440.
- Sent portfolio-final-part1..3.jpg + portfolio-final-full-1440.jpg.

## Run 2026-12-13 12:51 (post-compaction)
- Cloud placeholders replaced with Aswin's real sprites (sky-cloud-bank.webp, sky-cloud-wisp.webp) fetched from his live site. Rectangles gone.
- Display headings got word-spacing .09em; the about heading's "the keyboard." gap now reads as a space (was 13.1px, now ~22px).
- Local git repo initialised, branch master, commit 6934e3d, 60 files. NOT pushed: no GitHub credentials in this environment (gh not logged in, no token, github tool has no push).
- Unverified: whether github.com/sahilynot/portfolio-site is connected to a Vercel project. sahilore.vercel.app is the RESUME site; sahilynot.vercel.app is the live portfolio.
- Pending: recapture full-page render after the cloud/word-spacing fixes and send to parent.
- Vault request minted for a GitHub fine-grained PAT (request_B47DGFZKN35DT5WV7PKP2JCN5NW2OUHC), scoped to portfolio-site, Contents R/W, sandbox access on.
- Push script ready at /tmp/push.sh: fetches origin/main, layers this tree on top (read-tree --reset from master), fast-forward push, no force. Remote main currently holds the old static HTML site.
- Vercel: live sahilynot.vercel.app is byte-identical to repo index.html (diff = one trailing newline). Git-app connection still unverified; needs the Vercel dashboard Deployments screen.
- DEPLOYED. resume-site main: 55ad420 (CV) -> 09920d7 (portfolio) -> b7d914a (verified-author redeploy) -> d915e61 (vercel.json framework nextjs). Live: sahilore.vercel.app serves the portfolio, /resume serves the CV.
- Vercel project is under team samarthyaveers-projects, project "sahilore". Static preset was serving only public/ until vercel.json declared nextjs.
- Commits must be authored as 145579288+sahilynot@users.noreply.github.com or Vercel blocks the deploy.
