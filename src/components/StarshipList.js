import { useContext, useMemo } from 'react'
import { useSearchParams, useLocation, Link } from 'react-router-dom'
import StarshipCard from './StarshipCard'
import CatalogStatus from './CatalogStatus'
import { StarshipContext } from '../contexts/StarshipContext'
import { field, filterCatalog, paginate } from '../utils/catalog'

export default function StarshipList() {
  const { starships, status, favorites, compare, clearCompare } = useContext(StarshipContext)
  const [params, setParams] = useSearchParams()
  const location = useLocation()
  const query = params.get('q') || ''
  const shipClass = params.get('class') || ''
  const orderParam = params.get('sort') || 'name'
  const order = ['name', 'length', 'hyperdrive'].includes(orderParam) ? orderParam : 'name'
  const saved = params.get('saved') === '1'
  const classes = useMemo(() => [...new Set(starships.map(ship => field(ship.starship_class)))].sort((a, b) => a.localeCompare(b)), [starships])
  const results = useMemo(() => filterCatalog(starships, { query, shipClass, order, saved, favorites }), [starships, query, shipClass, order, saved, favorites])
  const { page, total, items } = paginate(results, Number(params.get('page') || 1))
  function update(key, value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value); else next.delete(key)
    if (key !== 'page') next.delete('page')
    setParams(next, { replace: key !== 'page' })
  }
  const returnPath = location.pathname + location.search
  return <main id="main-content" className="container archive-page">
    <section className="hero"><div><p className="eyebrow accent">GALACTIC INDEX / 01</p><h1>Starship archive<span>.</span></h1><p>Explore the fleet, compare specifications, and build your own collection.</p></div><div className="hero-stat"><strong>{starships.length || '—'}</strong><span>CATALOG RECORDS</span></div></section>
    <CatalogStatus/>
    {starships.length > 0 && <>
      <section className="filter-panel" aria-label="Catalog filters">
        <div className="filter-tabs"><button type="button" aria-pressed={!saved} onClick={() => update('saved', '')}>All ships <span>{starships.length}</span></button><button type="button" aria-pressed={saved} onClick={() => update('saved', '1')}>Favorites <span>{starships.filter(ship => favorites.includes(ship.id)).length}</span></button></div>
        <div className="filters"><label>Search<input type="search" value={query} onChange={e => update('q', e.target.value)} placeholder="Name, model or manufacturer"/></label><label>Ship class<select value={shipClass} onChange={e => update('class', e.target.value)}><option value="">All classes</option>{shipClass && !classes.includes(shipClass) && <option>{shipClass}</option>}{classes.map(value => <option key={value}>{value}</option>)}</select></label><label>Sort by<select value={order} onChange={e => update('sort', e.target.value === 'name' ? '' : e.target.value)}><option value="name">Name (A–Z)</option><option value="length">Length (largest first)</option><option value="hyperdrive">Hyperdrive (lowest first)</option></select></label></div>
        <div className="results-row"><p role="status" aria-live="polite">{results.length} {results.length === 1 ? 'record' : 'records'}{saved ? ' in favorites' : ' found'}{status === 'refreshing' ? ' · updating' : ''}</p><button type="button" className="text-button" onClick={() => setParams({})}>Reset filters</button></div>
      </section>
      {compare.length > 0 && <aside className="comparison-tray"><div><strong>{compare.length} / 3 ships selected</strong><p>{compare.length < 2 ? 'Choose at least two ships to compare.' : 'Compare the selected specifications side by side.'}</p></div><div className="tray-actions"><button type="button" className="action" onClick={clearCompare}>Clear</button>{compare.length >= 2 && <Link className="action primary" to={`/compare?ids=${compare.join(',')}`} state={{ returnPath }}>Compare ships →</Link>}</div></aside>}
      {items.length ? <div className="ship-grid">{items.map(ship => <StarshipCard key={ship.id} starship={ship} returnPath={returnPath}/>)}</div> : <section className="state-panel"><h2>No matching ships</h2><p>{saved && !favorites.length ? 'Save a ship using the star button to start your collection.' : 'Try a different search or reset the filters.'}</p><button type="button" className="action primary" onClick={() => setParams({})}>Browse all ships</button></section>}
      {total > 1 && <nav className="pagination-nav" aria-label="Catalog pages"><button type="button" className="action" disabled={page === 1} onClick={() => update('page', page - 1)}>← Previous</button><span>Page {page} of {total}</span><button type="button" className="action" disabled={page === total} onClick={() => update('page', page + 1)}>Next →</button></nav>}
    </>}
  </main>
}
