import { useContext } from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import { StarshipContext } from '../contexts/StarshipContext'
import CatalogStatus from './CatalogStatus'
import { ShipVisual } from './StarshipCard'
import { useLanguage } from '../i18n/LanguageContext'

export const specifications = [
  ['model','model'],['manufacturer','manufacturer'],['starship_class','starship_class'],['cost_in_credits','cost_in_credits'],['length','lengthField'],['max_atmosphering_speed','max_atmosphering_speed'],['crew','crew'],['passengers','passengers'],['cargo_capacity','cargo_capacity'],['consumables','consumables'],['hyperdrive_rating','hyperdrive_rating'],['MGLT','MGLT'],
]
export default function StarshipDetail() {
  const { starships,status,favorites,toggleFavorite } = useContext(StarshipContext)
  const { t,display } = useLanguage()
  const { id } = useParams()
  const { state } = useLocation()
  const ship = starships.find(value => value.id === id)
  const back = state?.returnPath || '/'
  return <main id="main-content" className="container detail-page"><Link className="back-link" to={back}>← {t('back')}</Link><CatalogStatus/>
    {ship ? <><section className="detail-hero"><ShipVisual key={ship.id} ship={ship} large/><div><p className="eyebrow accent">{t('record')} / {id.padStart(3,'0')}</p><h1>{ship.name}<span>.</span></h1><p>{display('starship_class',ship.starship_class)} · {display('model',ship.model)}</p><button className="action primary" type="button" aria-pressed={favorites.includes(id)} onClick={() => toggleFavorite(id)}>{favorites.includes(id) ? `★ ${t('removeFromFavorites')}` : `☆ ${t('saveToFavorites')}`}</button></div></section><section className="spec-panel"><h2>{t('technical')}</h2><dl className="spec-grid">{specifications.map(([key,label]) => <div key={key}><dt>{t(label)}</dt><dd>{display(key,ship[key])}</dd></div>)}</dl></section></> : (status === 'ready' || (status === 'error' && starships.length > 0)) && <div className="state-panel"><h1>{t('missingRecord')}</h1><p>{t(status === 'error' ? 'missingCached' : 'missing')}</p><Link to="/" className="action primary">{t('browseAll')}</Link></div>}
  </main>
}
