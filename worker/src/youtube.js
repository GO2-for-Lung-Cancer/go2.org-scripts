// YouTube feed for go2.org, built from the YouTube Data API v3.
// A full refresh costs roughly 30 quota units (of 10,000 a day).

const API = 'https://www.googleapis.com/youtube/v3'

async function yt(path, params, key, fetchImpl) {
  const qs = new URLSearchParams({ ...params, key })
  const res = await fetchImpl(`${API}/${path}?${qs}`)
  if (!res.ok) {
    let detail = ''
    try {
      detail = (await res.json())?.error?.message || ''
    } catch {
      // error body was not JSON; the status code is enough
    }
    throw new Error(`YouTube ${path} returned ${res.status} ${detail}`.trim())
  }
  return res.json()
}

// Largest thumbnail YouTube has for the item.
export function bestThumb(thumbnails = {}) {
  for (const size of ['maxres', 'standard', 'high', 'medium', 'default']) {
    if (thumbnails[size]?.url) return thumbnails[size].url
  }
  return ''
}

function toPlaylist(p) {
  return {
    id: p.id,
    title: p.snippet?.title || '',
    description: p.snippet?.description || '',
    itemCount: p.contentDetails?.itemCount ?? 0,
    thumbnail: bestThumb(p.snippet?.thumbnails),
  }
}

export function toVideo(v) {
  return {
    id: v.id,
    title: v.snippet?.title || '',
    description: v.snippet?.description || '',
    publishedAt: v.snippet?.publishedAt || '',
    thumbnail: bestThumb(v.snippet?.thumbnails),
    url: `https://www.youtube.com/watch?v=${v.id}`,
    viewCount: v.statistics?.viewCount ?? '0',
    likeCount: v.statistics?.likeCount ?? '0',
    commentCount: v.statistics?.commentCount ?? '0',
  }
}

async function channelPlaylists(env, f) {
  const out = []
  let pageToken
  do {
    const body = await yt(
      'playlists',
      {
        part: 'snippet,contentDetails',
        channelId: env.YOUTUBE_CHANNEL_ID,
        maxResults: '50',
        ...(pageToken ? { pageToken } : {}),
      },
      env.YOUTUBE_API_KEY,
      f
    )
    out.push(...(body.items || []).map(toPlaylist))
    pageToken = body.nextPageToken
  } while (pageToken)
  return out.sort((a, b) => a.title.localeCompare(b.title))
}

// Every video id in a playlist, in playlist order (including private/deleted ones,
// which are dropped later so per-playlist limits count them like the old Worker did).
export async function playlistVideoIds(playlistId, env, f = fetch, limit = Infinity) {
  const ids = []
  let pageToken
  do {
    const body = await yt(
      'playlistItems',
      { part: 'contentDetails', playlistId, maxResults: '50', ...(pageToken ? { pageToken } : {}) },
      env.YOUTUBE_API_KEY,
      f
    )
    for (const item of body.items || []) ids.push(item.contentDetails?.videoId)
    pageToken = body.nextPageToken
  } while (pageToken && ids.length < limit)
  return ids.slice(0, limit)
}

export async function videoDetails(ids, env, f = fetch) {
  const unique = [...new Set(ids.filter(Boolean))]
  const byId = {}
  for (let i = 0; i < unique.length; i += 50) {
    const body = await yt(
      'videos',
      { part: 'snippet,statistics', id: unique.slice(i, i + 50).join(','), maxResults: '50' },
      env.YOUTUBE_API_KEY,
      f
    )
    for (const v of body.items || []) byId[v.id] = toVideo(v)
  }
  return byId
}

async function fetchChannel(env, f) {
  const body = await yt('channels', { part: 'snippet,statistics', id: env.YOUTUBE_CHANNEL_ID }, env.YOUTUBE_API_KEY, f)
  const c = body.items?.[0]
  if (!c) throw new Error('YouTube channel not found')
  return {
    id: c.id,
    title: c.snippet?.title || '',
    handle: env.YOUTUBE_CHANNEL_HANDLE || c.snippet?.customUrl || '',
    description: c.snippet?.description || '',
    profileImage: c.snippet?.thumbnails?.high?.url || bestThumb(c.snippet?.thumbnails),
    subscriberCount: c.statistics?.subscriberCount ?? '0',
    viewCount: c.statistics?.viewCount ?? '0',
    videoCount: c.statistics?.videoCount ?? '0',
    url: env.YOUTUBE_CHANNEL_URL || `https://www.youtube.com/${c.snippet?.customUrl || 'channel/' + c.id}`,
  }
}

// Everything the feed needs, fetched once and cached in KV.
export async function fetchSnapshot(env, f = fetch) {
  const featuredIds = (env.YOUTUBE_FEATURED_PLAYLISTS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
  const [channel, categories] = await Promise.all([fetchChannel(env, f), channelPlaylists(env, f)])
  const featured = categories.filter((p) => featuredIds.includes(p.id))
  const order = {}
  for (const p of featured) order[p.id] = await playlistVideoIds(p.id, env, f)
  const videos = await videoDetails(Object.values(order).flat(), env, f)
  return { fetchedAt: new Date().toISOString(), channel, categories, featured, order, videos }
}

function limitOf(value) {
  const n = parseInt(value, 10)
  return Number.isFinite(n) && n > 0 ? n : Infinity
}

// GET /videos (no playlistId): featured playlists merged into one list.
export function buildFeed(snap, params) {
  const perPlaylist = limitOf(params.get('maxVideosPerPlaylist'))
  const seen = new Map()
  const playlists = snap.featured.map((p) => {
    const videos = (snap.order[p.id] || [])
      .slice(0, perPlaylist)
      .map((id) => snap.videos[id])
      .filter(Boolean)
    for (const v of videos) {
      const existing = seen.get(v.id)
      if (existing) {
        if (!existing.categories.includes(p.id)) existing.categories.push(p.id)
      } else {
        seen.set(v.id, { ...v, categories: [p.id] })
      }
    }
    return { ...p, videos }
  })
  return {
    channel: snap.channel,
    videos: [...seen.values()],
    playlists,
    categories: snap.categories,
    nextPageToken: null,
  }
}

// GET /videos?playlistId=…: one playlist, from cache when featured, otherwise live.
export async function buildPlaylistFeed(snap, playlistId, params, env, f = fetch) {
  const max = limitOf(params.get('maxVideos'))
  let ids = snap.order[playlistId]
  let byId = snap.videos
  if (!ids) {
    ids = await playlistVideoIds(playlistId, env, f, max === Infinity ? 500 : max)
    byId = await videoDetails(ids, env, f)
  }
  const videos = ids
    .slice(0, max)
    .map((id) => byId[id])
    .filter(Boolean)
    .map((v) => ({ ...v, categories: [playlistId] }))
  return { channel: snap.channel, videos, categories: [], nextPageToken: null }
}
