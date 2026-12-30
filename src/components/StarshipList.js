import { useContext, useMemo } from 'react'
import { useSearchParams, useLocation, Link } from 'react-router-dom'
import StarshipCard from './StarshipCard'
import CatalogStatus from './CatalogStatus'
import { StarshipContext } from '../contexts/StarshipContext'
import { field, filterCatalog, paginate } from '../utils/catalog'
import { localizeField, useLanguage } from '../i18n/LanguageContext'

export default function StarshipList() {
  const { starships, status, favorites, compare, clearCompare } = useContext(StarshipContext)
  const { t, lang, display } = useLanguage()
  const [params, setParams] = useSearchParams()
  const location = useLocation()
  const query = params.get('q') || ''
  const shipClass = (params.get('class') || '').toLowerCase()
  const orderParam = params.get('sort') || 'name'
  const order = ['name','length','hyperdrive'].includes(orderParam) ? orderParam : 'name'
  const saved = params.get('saved') === '1'
  const classes = useMemo(() => [...new Set(starships.map(ship => field(ship.starship_class).toLowerCase()))].sort((a,b) => localizeField(lang,'starship_class',a).localeCompare(localizeField(lang,'starship_class',b),lang)), [starships,lang])
  const results = useMemo(() => filterCatalog(starships, { query, shipClass, order, saved, favorites, classLabel: value => localizeField(lang,'starship_class',value), locale: lang }), [starships,query,shipClass,order,saved,favorites,lang])
  const { page, total, items } = paginate(results, Number(params.get('page') || 1))
  function update(key,value) {
    const next = new URLSearchParams(params)
    if (value) next.set(key,value); else next.delete(key)
    if (key !== 'page') next.delete('page')
    setParams(next,{replace:key !== 'page'})
  }
  const returnPath = location.pathname + location.search
  return <main id="main-content" className="container archive-page">
    <section className="hero"><div><p className="eyebrow accent">{t('index')} / 01</p><h1>{t('heroTitle')}<span>.</span></h1><p>{t('heroSubtitle')}</p></div><div className="hero-stat"><strong>{starships.length || '—'}</strong><span>{t('records')}</span></div></section>
    <CatalogStatus/>
    {starships.length > 0 && <>
      <section className="filter-panel" aria-label={t('filters')}>
        <div className="filter-tabs"><button type="button" aria-pressed={!saved} onClick={() => update('saved','')}>{t('allShips')} <span>{starships.length}</span></button><button type="button" aria-pressed={saved} onClick={() => update('saved','1')}>{t('favorites')} <span>{starships.filter(ship => favorites.includes(ship.id)).length}</span></button></div>
        <div className="filters"><label>{t('search')}<input type="search" value={query} onChange={e => update('q',e.target.value)} placeholder={t('searchPlaceholder')}/></label><label>{t('shipClass')}<select value={shipClass} onChange={e => update('class',e.target.value)}><option value="">{t('allClasses')}</option>{shipClass && !classes.includes(shipClass) && <option value={shipClass}>{display('starship_class',shipClass)}</option>}{classes.map(value => <option key={value} value={value}>{display('starship_class',value)}</option>)}</select></label><label>{t('sort')}<select value={order} onChange={e => update('sort',e.target.value === 'name' ? '' : e.target.value)}><option value="name">{t('nameOrder')}</option><option value="length">{t('lengthOrder')}</option><option value="hyperdrive">{t('hyperdriveOrder')}</option></select></label></div>
        <div className="results-row"><p role="status" aria-live="polite">{t(results.length === 1 ? 'result' : 'results',{n:results.length})} {t(saved ? 'inFavorites' : 'found')}{status === 'refreshing' ? ` · ${t('updating')}` : ''}</p><button type="button" className="text-button" onClick={() => setParams({})}>{t('resetFilters')}</button></div>
      </section>
      {compare.length > 0 && <aside className="comparison-tray"><div><strong>{t('selected',{n:compare.length})}</strong><p>{t(compare.length < 2 ? 'chooseTwo' : 'compareSideBySide')}</p></div><div className="tray-actions"><button type="button" className="action" onClick={clearCompare}>{t('clear')}</button>{compare.length >= 2 && <Link className="action primary" to={`/compare?ids=${compare.join(',')}`} state={{returnPath}}>{t('compareShips')} →</Link>}</div></aside>}
      {items.length ? <div className="ship-grid">{items.map(ship => <StarshipCard key={ship.id} starship={ship} returnPath={returnPath}/>)}</div> : <section className="state-panel"><h2>{t('noMatches')}</h2><p>{t(saved && !favorites.length ? 'saveHint' : 'resetHint')}</p><button type="button" className="action primary" onClick={() => setParams({})}>{t('browseAll')}</button></section>}
      {total > 1 && <nav className="pagination-nav" aria-label={t('pages')}><button type="button" className="action" disabled={page === 1} onClick={() => update('page',page-1)}>← {t('previous')}</button><span>{t('page',{page,total})}</span><button type="button" className="action" disabled={page === total} onClick={() => update('page',page+1)}>{t('next')} →</button></nav>}
    </>}
  </main>
}
