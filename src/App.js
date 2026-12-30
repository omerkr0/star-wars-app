import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import StarshipList from './components/StarshipList'
import StarshipDetail from './components/StarshipDetail'
import Comparison from './components/Comparison'
import { StarshipContextProvider } from './contexts/StarshipContext'

export function AppRoutes() {
  return <><a className="skip-link" href="#main-content">Skip to content</a><header className="app-header"><div className="container header-inner"><Link className="wordmark" to="/"><span className="brand-mark">✦</span><div>STARSHIP<span>ARCHIVE</span></div></Link><span className="header-label">UNOFFICIAL STAR WARS DATA EXPLORER</span></div></header><Routes><Route path="/" element={<StarshipList/>}/><Route path="/starships/:id" element={<StarshipDetail/>}/><Route path="/compare" element={<Comparison/>}/><Route path="*" element={<main id="main-content" className="container state-panel"><h1>Page not found</h1><Link className="action primary" to="/">Browse archive</Link></main>}/></Routes><footer className="container app-footer"><span>Independent fan project · Data: <a href="https://swapi.info/">SWAPI</a></span><span>STARSHIP ARCHIVE</span></footer></>
}

export default function App() {
  return <StarshipContextProvider><BrowserRouter><AppRoutes/></BrowserRouter></StarshipContextProvider>
}
