// Offline tests for the transforms. Parity with the old Worker is checked
// against live data by scripts/compare.mjs.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { buildDesignations, coeToFacility, coeToPin } from '../src/centers.js'
import { buildFeed, buildPlaylistFeed } from '../src/youtube.js'

const coe = {
  fid: '1',
  status: 'active',
  name: 'Test Hospital',
  address: { line1: '1 Main St', line2: 'Suite 2', city: 'Town', state: 'TX', zip: '75000', country: '' },
  latitude: 32.1,
  longitude: -96.2,
  phone: '555',
  website: 'https://x.test',
  image_url: '',
  current_des: ['screening_2025', 'screening_2026'],
  designations: [
    { type: 'screening', year: '2025' },
    { type: 'screening', year: '2026' },
    { type: 'ipn', year: '2026' },
  ],
}

test('COE pin drops an empty image_url and flattens the address', () => {
  const pin = coeToPin(coe)
  assert.equal(pin.address, '1 Main St')
  assert.equal(pin.lat, 32.1)
  assert.equal('image_url' in pin, false)
  assert.equal(coeToPin({ ...coe, image_url: 'https://i' }).image_url, 'https://i')
})

test('COE facility keeps every HCP field except the nested address', () => {
  const f = coeToFacility(coe)
  assert.equal(f.fid, '1')
  assert.equal(f.address, '1 Main St')
  assert.equal(f.latitude, undefined)
  assert.equal(f.category, 'COE')
})

test('designation counts are per entry, most common first', () => {
  const d = buildDesignations([coe, { ...coe, designations: [{ type: 'ipn', year: '2026' }], current_des: [] }])
  assert.deepEqual(d.types, [
    { type: 'screening', count: 2 },
    { type: 'ipn', count: 2 },
  ])
  assert.deepEqual(d.current_des[0], { value: 'screening_2025', count: 1 })
})

const v = (id) => ({ id, title: id })
const snap = {
  channel: { id: 'c' },
  categories: [{ id: 'A' }, { id: 'B' }, { id: 'Z' }],
  featured: [
    { id: 'A', title: 'A' },
    { id: 'B', title: 'B' },
  ],
  order: { A: ['1', 'gone', '2', '3'], B: ['2', '4'] },
  videos: { 1: v('1'), 2: v('2'), 3: v('3'), 4: v('4') },
}

test('feed merges featured playlists in order and drops unavailable videos', () => {
  const feed = buildFeed(snap, new URLSearchParams())
  assert.deepEqual(
    feed.videos.map((x) => x.id),
    ['1', '2', '3', '4']
  )
  assert.deepEqual(feed.videos[1].categories, ['A', 'B'])
  assert.equal(feed.playlists[0].videos.length, 3)
  assert.equal(feed.categories.length, 3)
  assert.equal(feed.nextPageToken, null)
})

test('maxVideosPerPlaylist counts unavailable videos, like the old Worker', () => {
  const feed = buildFeed(snap, new URLSearchParams('maxVideosPerPlaylist=2'))
  assert.deepEqual(
    feed.playlists[0].videos.map((x) => x.id),
    ['1']
  )
})

test('a cached playlist is served without calling YouTube', async () => {
  const out = await buildPlaylistFeed(snap, 'B', new URLSearchParams('maxVideos=1'), {}, () => {
    throw new Error('should not fetch')
  })
  assert.deepEqual(
    out.videos.map((x) => [x.id, x.categories]),
    [['2', ['B']]]
  )
  assert.deepEqual(out.categories, [])
})
