import { render, screen, fireEvent, within, waitFor } from '@testing-library/react'
import '@testing-library/jest-dom'
import { MemoryRouter } from 'react-router-dom'
import { AppRoutes } from './App'
import { StarshipContextProvider } from './contexts/StarshipContext'
import { CACHE_KEY } from './api/api'

const makeShip = (id, name = `Ship ${String(id).padStart(2, '0')}`) => ({ url: `https://swapi.info/api/starships/${id}/`, name, model: `Model ${id}`, manufacturer: id === 10 ? 'Corellian Engineering' : 'Other', starship_class: id % 2 ? 'Transport' : 'Starfighter', length: String(id * 100), hyperdrive_rating: String(id) })
const ships = Array.from({ length: 12 }, (_, index) => makeShip(index + 1))
function open(path = '/') {
  return render(<MemoryRouter initialEntries={[path]}><StarshipContextProvider><AppRoutes/></StarshipContextProvider></MemoryRouter>)
}
const ok = data => Promise.resolve({ ok: true, json: () => Promise.resolve(data) })
beforeEach(() => { window.localStorage.clear(); global.fetch = jest.fn(() => ok(ships)) })
afterEach(() => jest.restoreAllMocks())

test('loads once, searches the entire catalog, filters and paginates locally', async () => {
  open()
  await screen.findByRole('heading', { name: 'Ship 01' })
  expect(screen.getAllByRole('article')).toHaveLength(8)
  fireEvent.click(screen.getByRole('button', { name: 'Next →' }))
  expect(screen.getByRole('heading', { name: 'Ship 12' })).toBeInTheDocument()
  fireEvent.change(screen.getByRole('searchbox', { name: 'Search' }), { target: { value: 'Corellian' } })
  expect(screen.getAllByRole('article')).toHaveLength(1)
  expect(screen.getByRole('heading', { name: 'Ship 10' })).toBeInTheDocument()
  fireEvent.change(screen.getByRole('combobox', { name: 'Ship class' }), { target: { value: 'transport' } })
  expect(screen.getByRole('heading', { name: 'No matching ships' })).toBeInTheDocument()
  expect(global.fetch).toHaveBeenCalledTimes(1)
})

test('direct detail routes work before any catalog page has been visited', async () => {
  open('/starships/12')
  expect(screen.getByRole('status')).toHaveTextContent('Connecting')
  expect(await screen.findByRole('heading', { name: /^Ship 12/ })).toBeInTheDocument()
  expect(screen.getByText('1200')).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: '☆ Save to favorites' }))
  expect(screen.getByRole('button', { name: '★ Remove from favorites' })).toHaveAttribute('aria-pressed', 'true')
  fireEvent.click(screen.getByRole('link', { name: '← Back to archive' }))
  fireEvent.click(screen.getByRole('button', { name: 'Favorites 1' }))
  expect(screen.getAllByRole('article')).toHaveLength(1)
  expect(screen.getByRole('heading', { name: 'Ship 12' })).toBeInTheDocument()
})

test('favorite persists across reload', async () => {
  const view = open()
  await screen.findByRole('heading', { name: 'Ship 01' })
  fireEvent.click(screen.getByRole('button', { name: 'Save Ship 01 to favorites' }))
  await waitFor(() => expect(localStorage.getItem('starships:favorites:v1')).toBe('["1"]'))
  view.unmount()
  open('/?saved=1')
  expect(await screen.findByRole('button', { name: 'Remove Ship 01 from favorites' })).toHaveAttribute('aria-pressed', 'true')
  await waitFor(() => expect(screen.queryByText('Showing saved catalog while checking for updates…')).not.toBeInTheDocument())
})

test('comparison caps selection at three and supports sharable direct links', async () => {
  open()
  await screen.findByRole('heading', { name: 'Ship 01' })
  ;[1,2,3].forEach(id => fireEvent.click(screen.getByRole('button', { name: `Add Ship 0${id} to comparison` })))
  expect(screen.getByRole('button', { name: 'Add Ship 04 to comparison' })).toBeDisabled()
  fireEvent.click(screen.getByRole('link', { name: 'Compare ships →' }))
  const table = screen.getByRole('table', { name: 'Starship specifications' })
  expect(within(table).getByRole('columnheader', { name: 'Ship 03' })).toBeInTheDocument()
})

test('network failure renders a retry action and recovers', async () => {
  global.fetch.mockRejectedValueOnce(new Error('offline'))
  open('/starships/12')
  expect(await screen.findByRole('alert')).toHaveTextContent('Catalog unavailable')
  fireEvent.click(screen.getByRole('button', { name: 'Retry connection' }))
  expect(await screen.findByRole('heading', { name: /^Ship 12/ })).toBeInTheDocument()
  expect(global.fetch).toHaveBeenCalledTimes(2)
})

test('cached data is usable and marked stale when network fails', async () => {
  localStorage.setItem(CACHE_KEY, JSON.stringify({ ships, fetchedAt: 1000 }))
  global.fetch.mockRejectedValueOnce(new Error('offline'))
  open('/compare?ids=1,12')
  expect(await screen.findByRole('alert')).toHaveTextContent('Showing saved catalog')
  expect(screen.getByRole('columnheader', { name: 'Ship 12' })).toBeInTheDocument()
})

test('invalid direct route shows a missing-record state rather than throwing', async () => {
  open('/starships/9999')
  expect(await screen.findByRole('heading', { name: 'Record not found' })).toBeInTheDocument()
})


test('Turkish language localizes catalog, detail, comparison, accessible controls and persists', async () => {
  const view = open()
  await screen.findByRole('heading', { name: 'Ship 01' })
  expect(screen.getByRole('img', { name: 'Star Wars' })).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button', { name: 'Türkçe' }))
  expect(document.documentElement.lang).toBe('tr')
  expect(screen.getByRole('heading', {name:/Yıldız gemisi arşivi/})).toBeInTheDocument()
  expect(screen.getByRole('combobox', {name:'Gemi sınıfı'})).toBeInTheDocument()
  fireEvent.change(screen.getByRole('searchbox', {name:'Ara'}),{target:{value:'yıldız savaşçısı'}})
  expect(screen.getAllByRole('article')).toHaveLength(6)
  fireEvent.click(screen.getByRole('button',{name:'Ship 02 gemisini karşılaştırmaya ekle'}))
  fireEvent.click(screen.getByRole('button',{name:'Ship 04 gemisini karşılaştırmaya ekle'}))
  fireEvent.click(screen.getByRole('link',{name:'Gemileri karşılaştır →'}))
  expect(screen.getByRole('table',{name:'Yıldız gemilerinin teknik özellikleri'})).toBeInTheDocument()
  fireEvent.click(screen.getByRole('link',{name:'Ship 02'}))
  expect(screen.getByRole('heading',{name:'Teknik özellikler'})).toBeInTheDocument()
  expect(screen.getByRole('button',{name:'☆ Favorilere ekle'})).toBeInTheDocument()
  expect(localStorage.getItem('starships:language:v1')).toBe('tr')
  view.unmount()
  open('/starships/2')
  expect(await screen.findByRole('heading',{name:'Teknik özellikler'})).toBeInTheDocument()
  fireEvent.click(screen.getByRole('button',{name:'English'}))
  expect(screen.getByRole('heading',{name:'Technical specifications'})).toBeInTheDocument()
  await waitFor(() => expect(screen.queryByText('Showing saved catalog while checking for updates…')).not.toBeInTheDocument())
})

test('network failure is correctly translated in Turkish', async () => {
  localStorage.setItem('starships:language:v1','tr')
  global.fetch.mockRejectedValueOnce(new Error('offline'))
  open()
  expect(await screen.findByRole('alert')).toHaveTextContent('Kataloğa ulaşılamadı')
  fireEvent.click(screen.getByRole('button',{name:'Tekrar dene'}))
  expect(await screen.findByRole('heading',{name:'Ship 01'})).toBeInTheDocument()
})
