const API_URL = 'https://swapi.info/api/starships'
export const CACHE_KEY = 'starships:catalog:v1'

export function normalizeStarships(payload) {
  if (!Array.isArray(payload) || !payload.length) throw new Error('The catalog response was empty or invalid.')
  const ships = new Map()
  for (const item of payload) {
    const id = typeof item?.url === 'string' && item.url.match(/\/starships\/(\d+)\/?$/)?.[1]
    if (!id || typeof item.name !== 'string' || !item.name.trim()) continue
    ships.set(id, { ...item, id, name: item.name.trim(), model: typeof item.model === 'string' ? item.model : 'Unknown' })
  }
  if (!ships.size) throw new Error('The catalog did not contain any valid starships.')
  return [...ships.values()]
}

export async function getAllStarships(signal) {
  const response = await fetch(API_URL, { signal })
  if (!response.ok) throw new Error(`Catalog request failed (${response.status}).`)
  return normalizeStarships(await response.json())
}

export function readCatalogCache() {
  try {
    const value = JSON.parse(window.localStorage.getItem(CACHE_KEY))
    if (!value || !Number.isFinite(value.fetchedAt)) return null
    return { ships: normalizeStarships(value.ships), fetchedAt: value.fetchedAt }
  } catch {
    return null
  }
}

export function writeCatalogCache(ships, fetchedAt) {
  try {
    window.localStorage.setItem(CACHE_KEY, JSON.stringify({ ships, fetchedAt }))
  } catch { /* Catalog remains usable if storage is unavailable. */ }
}
