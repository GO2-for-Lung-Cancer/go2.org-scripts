# go2.org scripts

Custom JavaScript for [go2.org](https://go2.org), the GO2 for Lung Cancer website built in Webflow. It runs the footer email signup and Join Us form, the cancer centers maps, the events list, charts, the state map, glossary tooltips, tabs and a few smaller pieces.

The original code came from the Wonderup agency's Webflow starter. Since December 2026 it lives in this repository and is pinned by commit on the live site.

## How the live site loads it

The site-wide **footer custom code** in Webflow (Site settings → Custom code → Footer) loads:

```html
<script
  src="https://cdn.jsdelivr.net/gh/GO2-for-Lung-Cancer/go2.org-scripts@<COMMIT>/dist/main.js"
  defer
  type="module"
  onerror="... the same URL again as a retry ..."
></script>
```

- `<COMMIT>` is a full 40-character commit id, and it appears **twice**: in `src` and in the `onerror` retry. The two must always match.
- Pinning to a commit means the site changes only when someone moves the pin and publishes. Nothing on `main` goes live by itself.
- `dist/` is committed. jsDelivr serves the files straight from the repository at that commit, so the build has to be in the commit.

`src/main.js` looks for elements with a `data-component` attribute and loads the matching module from `src/components/`. Each component is wrapped so one failing component can't stop the others.

| `data-component`                          | Module                                          | Example page                                              |
| ----------------------------------------- | ----------------------------------------------- | --------------------------------------------------------- |
| `email-subscribe`                         | `forms/email-subscribe.js`                      | Footer, every page                                        |
| `join-us-form`                            | `forms/join-us.js`                              | /lung-cancer-support/help-line                            |
| `centers-all`                             | `centers-all.js`                                | /lung-cancer-treatment/centers                            |
| `centers-coe`                             | `centers-coe.js`                                | /lung-cancer/screening                                    |
| `events`                                  | `events.js`                                     | Events listing                                            |
| `graphics-bars`, `graphics-pies`          | `graphics/*.js`                                 | /lung-cancer/types-of-lung-cancer                         |
| `state-graphics`, `state-map`             | `graphics/state-graphics.js`, `state-map/*`     | /get-involved/lung-cancer-advocacy/state-cancer-plans     |
| `global-glossary`                         | `tooltip.js`                                    | Any page with `data-toggle="true"` on the glossary list   |
| `tabs`                                    | `tabs.js`                                       | /lung-cancer/stigma                                       |
| `toc`                                     | `table-of-contents.js`                          | /lung-cancer-treatment/side-effects/constipation          |
| `button-fixed`                            | `button-fixed.js`                               | Support bubble, every page                                |
| `breadcrumbs`, `social-share`, `youtube-feed`, `smoking-calculator`, `testimonial-slider`, `donation-form` | matching files | Various |

The HelpLine, Phone Buddy, Volunteer Phone Buddy, Share Your Story and Support Group forms on the live site are **not** sent by this repository. They use inline Webflow embeds (`window.FormHelpers`). The repository's `helpline`, `phone-buddy`, `volunteer-phone-buddy`, `including`, `mind-over-matter` and `share-your-story` modules match no live element today.

## Outside services

- **Make webhooks** (`hook.us2.make.com`) receive form submissions. By default Make replies with plain text `Accepted`, so code must accept a text reply and never call `response.json()` blindly. Use `readWebhookResponse` in `src/utils/functions.js`.
- **Cloudflare Worker** `go2-api.go2lc.workers.dev` (GO2's own Cloudflare account, repository `GO2-for-Lung-Cancer/api.go2.org`) feeds the centers maps and the YouTube feed. It replaced `go2-worker.nahuel-eba.workers.dev`, which ran on a Wonderup developer's personal account and is left running for now so this change can be rolled back by moving the footer pin.
- **Google Maps JavaScript API** for the centers maps and geocoding.
- **amCharts 5** (licensed) for the charts.

## Working on it

```bash
npm install
npm run dev       # rebuilds dist/ on change
npm run server    # serves dist/ at http://127.0.0.1:8080
```

`webflow-snippet.html` shows how to point a Webflow page at the local server while developing.

### Checks

```bash
npm run format:check   # Prettier
npm run lint           # ESLint (warnings are fine, errors fail)
npm run build          # formats, then builds dist/ with Rollup
npm test               # browser smoke tests against the built dist/
```

The smoke tests in `tests/` serve a small fixture page and the built `dist/main.js`, then drive it in Chromium with Playwright. They cover:

- the footer signup and Join Us forms, with text, JSON, empty and error replies;
- double-click protection, error messages linked to fields, and focus moving to the first invalid field;
- the component loader handling several instances of a component;
- the testimonial slider's keyboard and button labels.

Every request to Make is intercepted and answered by the test, so **the tests never send anything to the real webhooks.** The first time, install the browser with `npx playwright install chromium`.

GitHub Actions runs all four checks on every pull request. It also fails if `dist/` doesn't match a fresh build of `src/`.

## Releasing a change

1. Branch from `main`, make the change, then `npm run build` and commit both `src/` and `dist/`.
2. Open a pull request and let CI pass. Merge with squash, and note the merge commit id.
3. **Preview on the live site before publishing.** On any go2.org page, open the browser console and run:
   ```js
   let h = await fetch(location.href, { cache: 'no-store' }).then((r) => r.text())
   h = h.replaceAll('<CURRENT_COMMIT>', '<NEW_COMMIT>')
   document.open(); document.write(h); document.close()
   ```
   The page reloads with the new scripts. Nothing is published. When testing forms this way, stub `window.fetch` for `hook.us2.make.com` first so nothing real is submitted.
4. In Webflow, open the footer custom code and replace the commit id **in both places**. Change nothing else.
5. Before publishing, check for other unpublished changes in the Designer or CMS, and make sure they're meant to go live too. Publishing sends everything that's pending.
6. Publish. Then load a few affected pages with a cache-busting query (for example `?v=2`) and confirm the script URL shows the new commit and the feature works.

## Reverting

Pick whichever is faster:

- **Move the pin back.** Put the previous commit id back in both places in the footer and publish. The site is back to exactly what it ran before, within a minute or two. The pin history is below.
- **Revert in git.** Run `git revert <merge commit>`, rebuild, open and merge a PR, then move the pin to the new commit.

### Pin history

| Commit    | What went live                                                        | PR  |
| --------- | --------------------------------------------------------------------- | --- |
| `29c14e3` | Repository moved here from `wonderup-agency/go2-map-demo@main`         | –   |
| `58e8b2d` | Form replies parsed as text or JSON; no double submits                | #2  |
| `37ed890` | Support bubble: headset swap removed                                  | #1  |
| `a1e6920` | Loader runs every instance of a component, each one isolated          | #3  |
| `49aae9a` | Accessible form errors and search result announcements                | #4  |
| `062a0b0` | Smaller bundle, dead code removed                                     | #5  |
| `de2d963` | Centers maps: breakpoint handling, safe links, no stale results       | #6  |
| `e16bd1e` | Accessible tooltips, charts, state map, tabs, table of contents, slider | #7 |
| `9ba9653` | Centers maps search ZIP codes in the US only                          | #9  |
| `8fd0cc8` | Empty link removed from form and Donate buttons; Join Us link named   | #10, #11 |
| `5738146` | Every overlay link and share icon has a name screen readers can read  | #12 |

Add a row each time the pin moves.

## Accessibility notes

`fixUnnamedLinks()` in `src/utils/a11y.js` names the empty `a.item-link` overlays that Webflow buttons and cards use, after the button text or the card's visible heading. Many buttons say only "Learn more", which is what a screen reader then reads; more specific button text has to be set in Webflow.
