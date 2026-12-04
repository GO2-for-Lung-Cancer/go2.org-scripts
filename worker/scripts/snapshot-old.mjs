// Copies the curated NCI and CoC lists out of the old Worker into data/,
// and saves full snapshots of every old endpoint for later comparison.
// Run from worker/:  node scripts/snapshot-old.mjs
import { mkdir, writeFile } from 'node:fs/promises'

const OLD = process.env.OLD_WORKER || 'https://go2-worker.nahuel-eba.workers.dev'
const here = new URL('..', import.meta.url)

async function get(path) {
  const res = await fetch(OLD + path)
  if (!res.ok) throw new Error(`${path} returned ${res.status}`)
  return res.json()
}

const nci = await get('/centers?category=NCI')
const coc = await get('/centers?category=COC')
await writeFile(new URL('data/nci.json', here), JSON.stringify(nci.centers, null, 2) + '\n')
await writeFile(new URL('data/coc.json', here), JSON.stringify(coc.centers, null, 2) + '\n')
console.log(`data/nci.json: ${nci.centers.length} centers, data/coc.json: ${coc.centers.length} centers`)

const snapDir = new URL('snapshots/', here)
await mkdir(snapDir, { recursive: true })
const paths = {
  'pins.json': '/centers/pins',
  'centers.json': '/centers',
  'coe.json': '/centers?category=COE',
  'designations.json': '/centers/designations',
  'videos.json': '/videos?maxVideos=300&maxVideosPerPlaylist=300',
}
for (const [file, path] of Object.entries(paths)) {
  await writeFile(new URL(file, snapDir), JSON.stringify(await get(path)))
  console.log(`snapshots/${file} saved`)
}
