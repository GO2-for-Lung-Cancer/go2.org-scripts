// Centers data: COE from the HCP portal, NCI and CoC from curated lists.
// The shapes below were checked field for field against the old Worker's
// output on 2026-12-04 (all 1,305 pins and /centers records identical).

import NCI from '../data/nci.json' with { type: 'json' }
import COC from '../data/coc.json' with { type: 'json' }

export const CATEGORIES = ['COE', 'NCI', 'COC']

// Pull every active COE facility from the HCP portal's public REST endpoint.
export async function fetchCoe(baseUrl, fetchImpl = fetch) {
  const perPage = 500
  let page = 1
  let totalPages = 1
  const centers = []
  do {
    const url = `${baseUrl}?per_page=${perPage}&page=${page}`
    const res = await fetchImpl(url, { headers: { Accept: 'application/json' } })
    if (!res.ok) throw new Error(`HCP facilities page ${page} returned ${res.status}`)
    const body = await res.json()
    if (!Array.isArray(body.facilities)) throw new Error('HCP facilities response has no facilities array')
    centers.push(...body.facilities)
    totalPages = Number(body.total_pages) || 1
    page++
  } while (page <= totalPages)
  return centers
}

// Flat pin used by the "all centers" map.
export function coeToPin(c) {
  const a = c.address || {}
  const pin = {
    name: c.name,
    lat: c.latitude,
    lng: c.longitude,
    category: 'COE',
    address: a.line1 || '',
    city: a.city || '',
    state: a.state || '',
    zip: a.zip || '',
    phone: c.phone || '',
    website: c.website || '',
  }
  if (c.image_url) pin.image_url = c.image_url
  return pin
}

export function csvToPin(r, category) {
  return {
    name: r['Center Name'],
    lat: r.Latitude,
    lng: r.Longitude,
    category,
    address: r['Street Address'],
    city: r.City,
    state: r.State,
    zip: r['Zip Code'],
    phone: r['Phone Number'],
    website: r['Website URL'],
  }
}

// Normalized record used by GET /centers.
export function coeToFacility(c) {
  const { address, latitude, longitude, ...rest } = c
  const a = address || {}
  return {
    ...rest,
    address: a.line1 || '',
    city: a.city || '',
    state: a.state || '',
    zip: a.zip || '',
    lat: latitude,
    lng: longitude,
    category: 'COE',
  }
}

export function csvToFacility(r, category) {
  return {
    name: r['Center Name'],
    address: r['Street Address'],
    city: r.City,
    state: r.State,
    zip: r['Zip Code'],
    phone: r['Phone Number'],
    website: r['Website URL'],
    lat: r.Latitude,
    lng: r.Longitude,
    category,
    institution: r.Institution,
    center_type: r['Center Type'],
    additional_notes: r['Additional Notes'],
  }
}

export function buildPins(coe) {
  return [...coe.map(coeToPin), ...NCI.map((r) => csvToPin(r, 'NCI')), ...COC.map((r) => csvToPin(r, 'COC'))]
}

export function buildFacilities(coe) {
  return [
    ...coe.map(coeToFacility),
    ...NCI.map((r) => csvToFacility(r, 'NCI')),
    ...COC.map((r) => csvToFacility(r, 'COC')),
  ]
}

// Counts for the COE designation checkboxes, most common first.
// `types` counts designation entries (one facility can hold screening 2025 and 2026).
export function buildDesignations(coe) {
  const types = new Map()
  const current = new Map()
  for (const c of coe) {
    for (const d of c.designations || []) types.set(d.type, (types.get(d.type) || 0) + 1)
    for (const v of c.current_des || []) current.set(v, (current.get(v) || 0) + 1)
  }
  const byCount = (a, b) => b[1] - a[1]
  return {
    types: [...types].sort(byCount).map(([type, count]) => ({ type, count })),
    current_des: [...current].sort(byCount).map(([value, count]) => ({ value, count })),
  }
}

export function rawCategory(category, coe, lastFetchedAt) {
  if (category === 'COE') return { total: coe.length, lastFetchedAt, centers: coe }
  if (category === 'NCI') return { total: NCI.length, lastFetchedAt, centers: NCI }
  return { total: COC.length, lastFetchedAt, source: 'csv', centers: COC }
}

export const SCHEMA = {
  description: 'Schema reference for all /centers endpoints',
  endpoints: {
    'GET /centers': {
      description: 'All categories combined, each item normalized to a common shape',
      response: {
        total: 'number — total count across all categories',
        lastFetchedAt: 'ISO date string — when COE cache was last refreshed',
        facilities: [
          {
            name: 'string',
            address: 'string — street address',
            city: 'string',
            state: 'string',
            zip: 'string',
            phone: 'string',
            website: 'string',
            lat: 'number',
            lng: 'number',
            category: '"COE" | "NCI" | "COC"',
            institution: 'string (NCI/COC only)',
            center_type: 'string (NCI/COC only)',
            additional_notes: 'string (NCI/COC only)',
            '...category-specific fields': 'see per-category schemas below',
          },
        ],
      },
    },
    'GET /centers/pins': {
      description: 'All categories as flat map pins (used by the all-centers map)',
      response: {
        total: 'number',
        lastFetchedAt: 'ISO date string',
        pins: [
          {
            name: 'string',
            lat: 'number | null',
            lng: 'number | null',
            category: '"COE" | "NCI" | "COC"',
            address: 'string',
            city: 'string',
            state: 'string',
            zip: 'string',
            phone: 'string',
            website: 'string',
            image_url: 'string (COE only, when set)',
          },
        ],
      },
    },
    'GET /centers/designations': {
      description: 'COE designation counts (used by the COE map checkboxes)',
      response: { types: '[{ type, count }]', current_des: '[{ value, count }]' },
    },
    'GET /centers?category=COE': {
      description: 'Raw COE centers in original GO2 API structure (hcp.go2.org/wp-json/go2/v1/facilities)',
      response: { total: 'number', lastFetchedAt: 'ISO date string', centers: '[HCP facility objects]' },
    },
    'GET /centers?category=NCI': {
      description: 'Raw NCI centers from curated CSV data (bundled in worker)',
      response: { total: 'number', lastFetchedAt: 'ISO date string', centers: '[CSV row objects]' },
    },
    'GET /centers?category=COC': {
      description: 'Raw COC centers from curated CSV data (bundled in worker)',
      response: { total: 'number', lastFetchedAt: 'ISO date string', source: '"csv"', centers: '[CSV row objects]' },
    },
  },
}
