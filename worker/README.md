# go2-worker

GO2's own Cloudflare Worker behind the **centers maps** (`centers-all`, `centers-coe`) and the **YouTube feed** on go2.org.

It replaces `go2-worker.nahuel-eba.workers.dev`, which runs on a Wonderup developer's personal Cloudflare account. Routes and response shapes are the same, so switching the site over only means changing the base URL in `src/components/centers-all.js`, `centers-coe.js` and `youtube-feed.js`.

## Where the data comes from

| Data | Source | Key needed |
| --- | --- | --- |
| COE centers (about 1,166) | `https://hcp.go2.org/wp-json/go2/v1/facilities`, passed through unchanged | none |
| NCI centers (69) | `data/nci.json`, a curated list copied from the old Worker | none |
| CoC centers (70) | `data/coc.json`, a curated list copied from the old Worker | none |
| YouTube feed | YouTube Data API v3, channel `UCHJSlCXD7ahiXqeutuY5Tag` | `YOUTUBE_API_KEY` secret |

A cron trigger refreshes COE and YouTube data every hour into KV. Requests are served from KV, so a slow or failed upstream never slows the site, and a failed refresh keeps the last good copy.

## Routes

| Route | Used by | Notes |
| --- | --- | --- |
| `GET /centers/pins` | centers-all map | flat pins, all categories |
| `GET /centers?category=COE` | centers-coe map | raw HCP records |
| `GET /centers/designations` | centers-coe map | checkbox counts |
| `GET /centers` | not used by the site | all categories, normalized |
| `GET /centers?category=NCI` / `COC` | not used by the site | raw curated rows |
| `GET /centers/schema` | debugging | field reference |
| `GET /videos?maxVideos=&maxVideosPerPlaylist=` | YouTube feed | featured playlists merged, plus all channel playlists as categories |
| `GET /videos?playlistId=…&maxVideos=` | YouTube feed category filter | one playlist |
| `GET /health` | monitoring | cache counts and timestamps |
| `GET /refresh` | manual refresh | needs `Authorization: Bearer <REFRESH_TOKEN>`; otherwise 404 |

Differences from the old Worker, on purpose:

- `/refresh` needs a token. On the old Worker anyone could trigger it.
- `?source=api` (live FACS data for CoC, a rollback path) is gone; CoC always comes from the curated list.
- `/health` is new.

## First-time setup (run from `worker/`, signed in to GO2's Cloudflare account)

```sh
npm install
npx wrangler login                       # opens a browser; sign in to GO2's Cloudflare account
npm run snapshot-old                     # copies NCI and CoC lists into data/ and saves old responses
npx wrangler kv namespace create CACHE   # paste the id into wrangler.toml
npx wrangler secret put YOUTUBE_API_KEY  # paste the key at the prompt; it never touches git
npx wrangler secret put REFRESH_TOKEN    # any long random string
npm test
npm run deploy
npm run compare -- https://go2-worker.<account-subdomain>.workers.dev
```

`compare` fetches every route from both Workers and reports the first difference for each. View, like and subscriber counts and fetch timestamps are ignored because they change minute to minute.

## Switching the site over

Only after `compare` reports all routes match:

1. Change the base URL in the three components, `npm run build`, open a PR.
2. Merge, move the jsDelivr pin in the Webflow footer, publish, and check both maps and the video feed live.
3. Leave the old Worker running for a while so the change can be reverted by moving the pin back.

## YouTube API key

Create it in a GO2-owned Google Cloud project: enable **YouTube Data API v3**, create an API key, and restrict it to that API. The key is only ever used server side by this Worker, so no website restriction is needed. A full refresh uses about 30 of the 10,000 daily quota units.
