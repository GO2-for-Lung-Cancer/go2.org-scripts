// go2-worker: GO2-owned API behind the centers maps and YouTube feed on go2.org.
// Same routes and response shapes as the old go2-worker.nahuel-eba.workers.dev.

import { CATEGORIES, SCHEMA, buildDesignations, buildFacilities, buildPins, fetchCoe, rawCategory } from './centers.js'
import { buildFeed, buildPlaylistFeed, fetchSnapshot } from './youtube.js'

const KEY_COE = 'coe:v1'
const KEY_VIDEOS = 'videos:v1'

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

function json(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-cache', ...CORS },
  })
}

function notFound() {
  return new Response('404 Not Found', {
    status: 404,
    headers: { 'Content-Type': 'text/plain; charset=UTF-8', ...CORS },
  })
}

// ---- cache -------------------------------------------------------------

async function refreshCoe(env) {
  const centers = await fetchCoe(env.HCP_FACILITIES_URL)
  const snap = { lastFetchedAt: new Date().toISOString(), centers }
  await env.CACHE.put(KEY_COE, JSON.stringify(snap))
  return snap
}

async function refreshVideos(env) {
  const snap = await fetchSnapshot(env)
  await env.CACHE.put(KEY_VIDEOS, JSON.stringify(snap))
  return snap
}

// Serve from KV; only fetch live when the cache is empty (first run).
async function getCoe(env) {
  return (await env.CACHE.get(KEY_COE, 'json')) || refreshCoe(env)
}

async function getVideos(env) {
  return (await env.CACHE.get(KEY_VIDEOS, 'json')) || refreshVideos(env)
}

// Refresh both; a failure in one keeps the last good copy of it.
async function refreshAll(env) {
  const [coe, videos] = await Promise.allSettled([refreshCoe(env), refreshVideos(env)])
  const report = (r, pick) =>
    r.status === 'fulfilled'
      ? { ok: true, ...pick(r.value) }
      : { ok: false, error: String(r.reason?.message || r.reason) }
  return {
    coe: report(coe, (s) => ({ count: s.centers.length, lastFetchedAt: s.lastFetchedAt })),
    videos: report(videos, (s) => ({ count: Object.keys(s.videos).length, fetchedAt: s.fetchedAt })),
  }
}

// ---- routes ------------------------------------------------------------

async function handle(request, env) {
  const url = new URL(request.url)
  const path = url.pathname.replace(/\/+$/, '') || '/'

  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS })

  // Manual refresh, protected by a secret so it can't be triggered by anyone.
  if (path === '/refresh') {
    const auth = request.headers.get('Authorization') || ''
    if (!env.REFRESH_TOKEN || auth !== `Bearer ${env.REFRESH_TOKEN}`) return notFound()
    const started = Date.now()
    const sources = await refreshAll(env)
    return json({ success: sources.coe.ok && sources.videos.ok, fetchDurationMs: Date.now() - started, sources })
  }

  if (request.method !== 'GET') return notFound()

  if (path === '/centers/schema') return json(SCHEMA)

  if (path === '/centers/designations') {
    const { centers } = await getCoe(env)
    return json(buildDesignations(centers))
  }

  if (path === '/centers/pins') {
    const { centers, lastFetchedAt } = await getCoe(env)
    const pins = buildPins(centers)
    return json({ total: pins.length, pins, lastFetchedAt })
  }

  if (path === '/centers') {
    const category = url.searchParams.get('category')?.toUpperCase()
    if (category && !CATEGORIES.includes(category)) {
      return json({ message: 'Invalid category. Valid values: COE, NCI, COC.' }, 400)
    }
    const { centers, lastFetchedAt } = await getCoe(env)
    if (category) return json(rawCategory(category, centers, lastFetchedAt))
    const facilities = buildFacilities(centers)
    return json({ total: facilities.length, facilities, lastFetchedAt })
  }

  if (path === '/videos') {
    const snap = await getVideos(env)
    const playlistId = url.searchParams.get('playlistId')
    if (playlistId) return json(await buildPlaylistFeed(snap, playlistId, url.searchParams, env))
    return json(buildFeed(snap, url.searchParams))
  }

  if (path === '/health') {
    const [coe, videos] = await Promise.all([env.CACHE.get(KEY_COE, 'json'), env.CACHE.get(KEY_VIDEOS, 'json')])
    return json({
      coe: coe ? { count: coe.centers.length, lastFetchedAt: coe.lastFetchedAt } : null,
      videos: videos ? { count: Object.keys(videos.videos).length, fetchedAt: videos.fetchedAt } : null,
    })
  }

  return notFound()
}

export default {
  async fetch(request, env) {
    try {
      return await handle(request, env)
    } catch (err) {
      console.error(err)
      return json({ message: 'Upstream data unavailable', error: String(err?.message || err) }, 502)
    }
  },

  async scheduled(event, env, ctx) {
    ctx.waitUntil(
      refreshAll(env).then((r) => {
        if (!r.coe.ok || !r.videos.ok) console.error('Scheduled refresh had failures', JSON.stringify(r))
      })
    )
  },
}
