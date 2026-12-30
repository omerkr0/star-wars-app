import { useContext } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { StarshipContext } from '../contexts/StarshipContext'
import { specifications } from './StarshipDetail'
import CatalogStatus from './CatalogStatus'
import { ShipVisual } from './StarshipCard'
import { useLanguage } from '../i18n/LanguageContext'

export default function Comparison() {
  const { starships,status } = useContext(StarshipContext)
  const { t,display } = useLanguage()
  const [params] = useSearchParams()
  const { state } = useLocation()
  const ids = [...new Set((params.get('ids') || '').split(',').filter(id => /^\d+$/.test(id)))].slice(0,3)
  const ships = ids.map(id => starships.find(ship => ship.id === id)).filter(Boolean)
  return <main id="main-content" className="container detail-page"><Link className="back-link" to={state?.returnPath || '/'}>← {t('back')}</Link><CatalogStatus/><p className="eyebrow accent">{t('index')} / 02</p><h1>{t('fleetTitle')}<span>.</span></h1>
    {ships.length >= 2 ? <><p className="muted">{t('compareIntro',{n:ships.length})}</p>{ships.length < ids.length && <p role="status">{t('missingCompare')}</p>}<div className="compare-visuals">{ships.map(ship => <div key={ship.id}><ShipVisual ship={ship}/><strong>{ship.name}</strong></div>)}</div><div className="comparison-table-wrap"><table className="comparison-table"><caption>{t('tableCaption')}</caption><thead><tr><th scope="col">{t('specification')}</th>{ships.map(ship => <th scope="col" key={ship.id}><Link to={`/starships/${ship.id}`}>{ship.name}</Link></th>)}</tr></thead><tbody>{specifications.map(([key,label]) => <tr key={key}><th scope="row">{t(label)}</th>{ships.map(ship => <td key={ship.id}>{display(key,ship[key])}</td>)}</tr>)}</tbody></table></div></> : (status === 'ready' || (status === 'error' && starships.length > 0)) && <div className="state-panel"><h2>{t('chooseValid')}</h2><p>{t('chooseHint')}</p><Link className="action primary" to="/">{t('browseAll')}</Link></div>}
  </main>
}
