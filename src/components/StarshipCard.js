import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { StarshipContext } from '../contexts/StarshipContext'
import { field, numericField } from '../utils/catalog'

export function ShipVisual({ ship }) {
  return <div className="ship-visual" aria-hidden="true"><div className="orbital-line"/><div className="orbital-line inner"/><span className="registry-no">SW / {ship.id.padStart(3, '0')}</span><span className="crosshair">+</span><span className="visual-label">ARCHIVE RECORD</span></div>
}

export default function StarshipCard({ starship, returnPath }) {
  const { favorites, toggleFavorite, compare, toggleCompare } = useContext(StarshipContext)
  const selected = compare.includes(starship.id)
  const saved = favorites.includes(starship.id)
  return <article className="ship-card">
    <ShipVisual ship={starship}/>
    <div className="ship-content">
      <div className="card-topline"><span className="eyebrow">{field(starship.starship_class)}</span><button type="button" className="favorite" aria-label={`${saved ? 'Remove' : 'Save'} ${starship.name} ${saved ? 'from' : 'to'} favorites`} aria-pressed={saved} onClick={() => toggleFavorite(starship.id)}>{saved ? '★' : '☆'}</button></div>
      <h2><Link to={`/starships/${starship.id}`} state={{ returnPath }}>{starship.name}</Link></h2>
      <p className="model-text">{field(starship.model)}</p>
      <dl className="card-facts"><div><dt>Hyperdrive</dt><dd>{field(starship.hyperdrive_rating)}</dd></div><div><dt>Length</dt><dd>{field(starship.length)}{numericField(starship.length) !== null ? ' m' : ''}</dd></div></dl>
      <button type="button" className="action compare-toggle" disabled={!selected && compare.length >= 3} aria-pressed={selected} aria-label={`${selected ? 'Remove' : 'Add'} ${starship.name} ${selected ? 'from' : 'to'} comparison`} onClick={() => toggleCompare(starship.id)}>{selected ? '✓ In comparison' : '+ Compare'}</button>
    </div>
  </article>
}
