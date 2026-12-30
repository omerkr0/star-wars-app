import { useContext } from 'react'
import { Link, useLocation, useSearchParams } from 'react-router-dom'
import { StarshipContext } from '../contexts/StarshipContext'
import { specifications } from './StarshipDetail'
import CatalogStatus from './CatalogStatus'
import { field } from '../utils/catalog'

export default function Comparison() {
  const { starships, status } = useContext(StarshipContext)
  const [params] = useSearchParams()
  const { state } = useLocation()
  const ids = [...new Set((params.get('ids') || '').split(',').filter(id => /^\d+$/.test(id)))].slice(0, 3)
  const ships = ids.map(id => starships.find(ship => ship.id === id)).filter(Boolean)
  return <main id="main-content" className="container detail-page"><Link className="back-link" to={state?.returnPath || '/'}>← Back to archive</Link><CatalogStatus/><p className="eyebrow accent">GALACTIC INDEX / 02</p><h1>Fleet comparison<span>.</span></h1>
    {ships.length >= 2 ? <><p className="muted">Compare {ships.length} catalog records. Unknown values are shown explicitly.</p>{ships.length < ids.length && <p role="status">One or more requested records are unavailable.</p>}<div className="comparison-table-wrap"><table className="comparison-table"><caption>Starship specifications</caption><thead><tr><th scope="col">Specification</th>{ships.map(ship => <th scope="col" key={ship.id}><Link to={`/starships/${ship.id}`}>{ship.name}</Link></th>)}</tr></thead><tbody>{specifications.map(([key, label]) => <tr key={key}><th scope="row">{label}</th>{ships.map(ship => <td key={ship.id}>{field(ship[key])}</td>)}</tr>)}</tbody></table></div></> : (status === 'ready' || (status === 'error' && starships.length > 0)) && <div className="state-panel"><h2>Choose at least two valid records</h2><p>Return to the archive and add ships to the comparison.</p><Link className="action primary" to="/">Browse all ships</Link></div>}
  </main>
}
