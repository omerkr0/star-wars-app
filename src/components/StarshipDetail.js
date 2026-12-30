import { useContext } from 'react'
import { Link, useParams, useLocation } from 'react-router-dom'
import { StarshipContext } from '../contexts/StarshipContext'
import CatalogStatus from './CatalogStatus'
import { ShipVisual } from './StarshipCard'
import { field } from '../utils/catalog'

export const specifications = [
  ['model', 'Model'], ['manufacturer', 'Manufacturer'], ['starship_class', 'Class'], ['cost_in_credits', 'Cost (credits)'], ['length', 'Length (m)'], ['max_atmosphering_speed', 'Atmospheric speed'], ['crew', 'Crew'], ['passengers', 'Passengers'], ['cargo_capacity', 'Cargo capacity (kg)'], ['consumables', 'Consumables'], ['hyperdrive_rating', 'Hyperdrive rating'], ['MGLT', 'MGLT']
]

export default function StarshipDetail() {
  const { starships, status, favorites, toggleFavorite } = useContext(StarshipContext)
  const { id } = useParams()
  const { state } = useLocation()
  const ship = starships.find(value => value.id === id)
  const back = state?.returnPath || '/'
  return <main id="main-content" className="container detail-page"><Link className="back-link" to={back}>← Back to archive</Link><CatalogStatus/>
    {ship ? <><section className="detail-hero"><ShipVisual ship={ship}/><div><p className="eyebrow accent">RECORD / {id.padStart(3, '0')}</p><h1>{ship.name}<span>.</span></h1><p>{field(ship.starship_class)} · {field(ship.model)}</p><button className="action primary" type="button" aria-pressed={favorites.includes(id)} onClick={() => toggleFavorite(id)}>{favorites.includes(id) ? '★ Remove from favorites' : '☆ Save to favorites'}</button></div></section><section className="spec-panel"><h2>Technical specifications</h2><dl className="spec-grid">{specifications.map(([key, label]) => <div key={key}><dt>{label}</dt><dd>{field(ship[key])}</dd></div>)}</dl></section></> : (status === 'ready' || (status === 'error' && starships.length > 0)) && <div className="state-panel"><h1>Record not found</h1><p>{status === 'error' ? 'This record is not in the saved catalog. Retry the connection to check the latest catalog.' : 'This record does not exist in the catalog.'}</p><Link to="/" className="action primary">Browse all ships</Link></div>}
  </main>
}
