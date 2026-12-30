import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import StarshipList from './components/StarshipList'
import StarshipDetail from './components/StarshipDetail'
import Comparison from './components/Comparison'
import { StarshipContextProvider } from './contexts/StarshipContext'
import { LanguageProvider, useLanguage } from './i18n/LanguageContext'
import logo from './assets/star-wars-logo.png'

function AppLayout() {
  const { t, lang, setLanguage } = useLanguage()
  return <><a className="skip-link" href="#main-content">{t('skip')}</a><header className="app-header"><div className="container header-inner"><Link className="wordmark" to="/" aria-label={`Star Wars · ${t('archive')}`}><img className="star-wars-logo" src={logo} alt="Star Wars"/><div><span>{t('footer')}</span></div></Link><span className="header-label">{t('tagline')}</span><div className="language-switch" role="group" aria-label={t('language')}><button type="button" lang="tr" aria-label="Türkçe" aria-pressed={lang === 'tr'} onClick={() => setLanguage('tr')}>TR</button><button type="button" lang="en" aria-label="English" aria-pressed={lang === 'en'} onClick={() => setLanguage('en')}>EN</button></div></div></header><Routes><Route path="/" element={<StarshipList/>}/><Route path="/starships/:id" element={<StarshipDetail/>}/><Route path="/compare" element={<Comparison/>}/><Route path="*" element={<main id="main-content" className="container state-panel"><h1>{t('pageNotFound')}</h1><Link className="action primary" to="/">{t('browseArchive')}</Link></main>}/></Routes><footer className="container app-footer"><span>{t('fanProject')} · {t('data')}: <a href="https://swapi.info/">SWAPI</a></span><span>{t('footer')}</span></footer></>
}
export function AppRoutes() { return <LanguageProvider><AppLayout/></LanguageProvider> }
export default function App() { return <StarshipContextProvider><BrowserRouter><AppRoutes/></BrowserRouter></StarshipContextProvider> }
