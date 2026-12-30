export const PAGE_SIZE = 8
export const FAVORITES_KEY = 'starships:favorites:v1'

export const field = (value) => {
  const text = typeof value === 'string' || typeof value === 'number' ? String(value).trim() : ''
  if (!text || /^unknown$/i.test(text)) return 'Unknown'
  if (/^n\/a$/i.test(text)) return 'Not applicable'
  return text
}

export function numericField(value) {
  const text = field(value).replace(/,/g, '')
  return /^\d+(\.\d+)?$/.test(text) ? Number(text) : null
}

export function filterCatalog(ships, { query = '', shipClass = '', order = 'name', saved = false, favorites = [] } = {}) {
  const term = query.trim().toLowerCase()
  return ships.filter(ship => (
    (!saved || favorites.includes(ship.id)) &&
    (!shipClass || field(ship.starship_class) === shipClass) &&
    (!term || [ship.name, ship.model, ship.manufacturer, ship.starship_class].some(value => field(value).toLowerCase().includes(term)))
  )).sort((a, b) => {
    if (order === 'length' || order === 'hyperdrive') {
      const key = order === 'length' ? 'length' : 'hyperdrive_rating'
      const left = numericField(a[key]), right = numericField(b[key])
      if (left === null && right !== null) return 1
      if (left !== null && right === null) return -1
      if (left !== null && right !== null && left !== right) return order === 'length' ? right - left : left - right
    }
    return a.name.localeCompare(b.name)
  })
}

export function paginate(items, requestedPage) {
  const total = Math.max(1, Math.ceil(items.length / PAGE_SIZE))
  const page = Math.min(total, Math.max(1, Number.isSafeInteger(requestedPage) ? requestedPage : 1))
  return { page, total, items: items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE) }
}

export function readFavorites() {
  try {
    const values = JSON.parse(window.localStorage.getItem(FAVORITES_KEY))
    return Array.isArray(values) ? [...new Set(values.filter(id => typeof id === 'string' && /^\d+$/.test(id)))] : []
  } catch { return [] }
}
