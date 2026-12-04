// Compares the new Worker with the old one, endpoint by endpoint.
// Run from worker/:  node scripts/compare.mjs https://go2-worker.<account>.workers.dev
// Exits 1 if any endpoint differs. Timestamps and live YouTube counts are ignored.

const OLD = process.env.OLD_WORKER || 'https://go2-worker.nahuel-eba.workers.dev'
const NEW = (process.argv[2] || '').replace(/\/$/, '')
if (!NEW) {
  console.error('Usage: node scripts/compare.mjs <new worker base url>')
  process.exit(2)
}

const VOLATILE = new Set(['lastFetchedAt', 'viewCount', 'likeCount', 'commentCount', 'subscriberCount', 'videoCount'])

// Sort object keys and drop volatile fields so only real differences remain.
function canon(value) {
  if (Array.isArray(value)) return value.map(canon)
  if (value && typeof value === 'object') {
    const out = {}
    for (const k of Object.keys(value).sort()) if (!VOLATILE.has(k)) out[k] = canon(value[k])
    return out
  }
  return value
}

function firstDiff(a, b, path = '') {
  if (JSON.stringify(a) === JSON.stringify(b)) return null
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return `${path || '(root)'}: length ${a.length} vs ${b.length}`
    for (let i = 0; i < a.length; i++) {
      const d = firstDiff(a[i], b[i], `${path}[${i}]`)
      if (d) return d
    }
  }
  if (a && b && typeof a === 'object' && typeof b === 'object') {
    for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
      const d = firstDiff(a[k], b[k], `${path}.${k}`)
      if (d) return d
    }
  }
  return `${path || '(root)'}: ${JSON.stringify(a)?.slice(0, 200)} vs ${JSON.stringify(b)?.slice(0, 200)}`
}

const PATHS = [
  '/centers/pins',
  '/centers',
  '/centers?category=COE',
  '/centers?category=NCI',
  '/centers?category=COC',
  '/centers?category=XYZ',
  '/centers/designations',
  '/videos?maxVideos=300&maxVideosPerPlaylist=300',
  '/videos?maxVideos=5&maxVideosPerPlaylist=2',
  '/videos?playlistId=PL8_KOm1YR5MoO44I3RPgPf4DAv4vsoqzh&maxVideos=300',
  '/videos?playlistId=PL8_KOm1YR5MpQTKDHap8YIgUlKP9vcoyL&maxVideos=300',
  '/does-not-exist',
]

let failures = 0
for (const p of PATHS) {
  const [o, n] = await Promise.all([fetch(OLD + p), fetch(NEW + p)])
  const [ot, nt] = await Promise.all([o.text(), n.text()])
  let diff = null
  if (o.status !== n.status) diff = `status ${o.status} vs ${n.status}`
  else {
    let oj, nj
    try {
      oj = JSON.parse(ot)
      nj = JSON.parse(nt)
    } catch {
      // not JSON (e.g. the plain-text 404); compared as text below
    }
    diff = oj !== undefined ? firstDiff(canon(oj), canon(nj)) : ot === nt ? null : 'body text differs'
  }
  console.log(`${diff ? 'DIFF' : 'same'}  ${p}${diff ? '\n      ' + diff : ''}`)
  if (diff) failures++
}
console.log(failures ? `\n${failures} endpoint(s) differ` : '\nAll endpoints match')
process.exit(failures ? 1 : 0)
