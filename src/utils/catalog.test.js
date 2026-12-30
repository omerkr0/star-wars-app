import { field, filterCatalog, paginate } from './catalog'
import { normalizeStarships } from '../api/api'

test('normalizes trailing slash URLs, removes invalid records and deduplicates by ID', () => {
  const a = { url: 'https://swapi.info/api/starships/1/', name: 'Alpha' }
  expect(normalizeStarships([a, { ...a, name: 'Updated' }, { url: 'invalid', name: 'Skip' }])).toEqual([{ ...a, id: '1', model: 'Unknown', name: 'Updated' }])
  expect(() => normalizeStarships({ results: [] })).toThrow()
  expect(() => normalizeStarships([{ name: 'missing id' }])).toThrow()
})

test('numeric sorting keeps unknown values last and search is case insensitive', () => {
  const ships = [{ id: '1', name: 'Alpha', length: 'unknown' }, { id: '2', name: 'Beta', length: '1,000' }, { id: '3', name: 'Gamma', length: '100' }]
  expect(filterCatalog(ships, { order: 'length' }).map(x => x.id)).toEqual(['2','3','1'])
  expect(filterCatalog(ships, { query: ' ALPHA ' }).map(x => x.id)).toEqual(['1'])
  expect(field(undefined)).toBe('Unknown')
})

test('pagination clamps invalid, negative and excessive page numbers', () => {
  const data = Array.from({length: 10}, (_, i) => i)
  expect(paginate(data, NaN).page).toBe(1)
  expect(paginate(data, -5).page).toBe(1)
  expect(paginate(data, 99)).toEqual({page: 2, total: 2, items:[8,9]})
})
