import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { field } from '../utils/catalog'

export const LANGUAGE_KEY = 'starships:language:v1'
const words = {
  en: {
    skip: 'Skip to content', archive: 'ARCHIVE', tagline: 'Unofficial Star Wars data explorer', language: 'Language',
    fanProject: 'Independent fan project', data: 'Data', footer: 'STARSHIP ARCHIVE', pageNotFound: 'Page not found', browseArchive: 'Browse archive',
    index: 'GALACTIC INDEX', heroTitle: 'Starship archive', heroSubtitle: 'Explore the fleet, compare specifications, and build your own collection.', records: 'CATALOG RECORDS',
    filters: 'Catalog filters', allShips: 'All ships', favorites: 'Favorites', search: 'Search', searchPlaceholder: 'Name, model or manufacturer', shipClass: 'Ship class', allClasses: 'All classes', sort: 'Sort by', nameOrder: 'Name (A–Z)', lengthOrder: 'Length (largest first)', hyperdriveOrder: 'Hyperdrive (lowest first)', result: '{n} record', results: '{n} records', found: 'found', inFavorites: 'in favorites', updating: 'updating', resetFilters: 'Reset filters',
    selected: '{n} / 3 ships selected', chooseTwo: 'Choose at least two ships to compare.', compareSideBySide: 'Compare the selected specifications side by side.', clear: 'Clear', compareShips: 'Compare ships', noMatches: 'No matching ships', saveHint: 'Save a ship using the star button to start your collection.', resetHint: 'Try a different search or reset the filters.', browseAll: 'Browse all ships', pages: 'Catalog pages', previous: 'Previous', next: 'Next', page: 'Page {page} of {total}',
    saveFavorite: 'Save {name} to favorites', removeFavorite: 'Remove {name} from favorites', saveToFavorites: 'Save to favorites', removeFromFavorites: 'Remove from favorites', addCompare: 'Add {name} to comparison', removeCompare: 'Remove {name} from comparison', inCompare: 'In comparison', compare: 'Compare', hyperdrive: 'Hyperdrive', length: 'Length',
    sourceArt: 'Linked artwork', schematic: 'Illustrative schematic', diagramAlt: 'Illustrative schematic of {name}', imageAlt: '{name} artwork',
    connecting: 'Connecting to the archives…', retrieving: 'Retrieving the starship catalog.', savedCatalog: 'Showing saved catalog', unavailable: 'Catalog unavailable', networkError: 'Could not reach the starship catalog. Check your connection and try again.', lastUpdated: 'Last updated', retry: 'Retry connection', refreshing: 'Showing saved catalog while checking for updates…',
    back: 'Back to archive', record: 'RECORD', technical: 'Technical specifications', missingRecord: 'Record not found', missingCached: 'This record is not in the saved catalog. Retry the connection to check the latest catalog.', missing: 'This record does not exist in the catalog.', fleetTitle: 'Fleet comparison', compareIntro: 'Compare {n} catalog records. Unknown values are shown explicitly.', missingCompare: 'One or more requested records are unavailable.', tableCaption: 'Starship specifications', specification: 'Specification', chooseValid: 'Choose at least two valid records', chooseHint: 'Return to the archive and add ships to the comparison.',
    model: 'Model', manufacturer: 'Manufacturer', starship_class: 'Class', cost_in_credits: 'Cost (credits)', lengthField: 'Length (m)', max_atmosphering_speed: 'Atmospheric speed', crew: 'Crew', passengers: 'Passengers', cargo_capacity: 'Cargo capacity (kg)', consumables: 'Consumables', hyperdrive_rating: 'Hyperdrive rating', MGLT: 'MGLT', unknown: 'Unknown', notApplicable: 'Not applicable', none: 'None',
  },
  tr: {
    skip: 'İçeriğe geç', archive: 'ARŞİV', tagline: 'Resmî olmayan Star Wars veri arşivi', language: 'Dil',
    fanProject: 'Bağımsız hayran projesi', data: 'Veri kaynağı', footer: 'GEMİ ARŞİVİ', pageNotFound: 'Sayfa bulunamadı', browseArchive: 'Arşivi keşfet',
    index: 'GALAKTİK DİZİN', heroTitle: 'Yıldız gemisi arşivi', heroSubtitle: 'Filoyu keşfet, teknik özellikleri karşılaştır ve kendi koleksiyonunu oluştur.', records: 'KATALOG KAYDI',
    filters: 'Katalog filtreleri', allShips: 'Tüm gemiler', favorites: 'Favoriler', search: 'Ara', searchPlaceholder: 'Gemi adı, model veya üretici', shipClass: 'Gemi sınıfı', allClasses: 'Tüm sınıflar', sort: 'Sırala', nameOrder: 'Ada göre (A–Z)', lengthOrder: 'Uzunluk (büyükten küçüğe)', hyperdriveOrder: 'Hiper sürücü (küçükten büyüğe)', result: '{n} kayıt', results: '{n} kayıt', found: 'bulundu', inFavorites: 'favorilerde', updating: 'güncelleniyor', resetFilters: 'Filtreleri sıfırla',
    selected: '{n} / 3 gemi seçildi', chooseTwo: 'Karşılaştırmak için en az iki gemi seç.', compareSideBySide: 'Seçtiğin gemilerin özelliklerini yan yana karşılaştır.', clear: 'Temizle', compareShips: 'Gemileri karşılaştır', noMatches: 'Eşleşen gemi yok', saveHint: 'Koleksiyonuna başlamak için yıldız düğmesiyle bir gemiyi favorile.', resetHint: 'Farklı bir arama dene veya filtreleri sıfırla.', browseAll: 'Tüm gemileri keşfet', pages: 'Katalog sayfaları', previous: 'Önceki', next: 'Sonraki', page: '{page} / {total}. sayfa',
    saveFavorite: '{name} gemisini favorilere ekle', removeFavorite: '{name} gemisini favorilerden çıkar', saveToFavorites: 'Favorilere ekle', removeFromFavorites: 'Favorilerden çıkar', addCompare: '{name} gemisini karşılaştırmaya ekle', removeCompare: '{name} gemisini karşılaştırmadan çıkar', inCompare: 'Karşılaştırmada', compare: 'Karşılaştır', hyperdrive: 'Hiper sürücü', length: 'Uzunluk',
    sourceArt: 'Bağlantılı illüstrasyon', schematic: 'Temsili şema', diagramAlt: '{name} için temsili gemi şeması', imageAlt: '{name} illüstrasyonu',
    connecting: 'Arşive bağlanılıyor…', retrieving: 'Yıldız gemisi kataloğu alınıyor.', savedCatalog: 'Kayıtlı katalog gösteriliyor', unavailable: 'Kataloğa ulaşılamadı', networkError: 'Yıldız gemisi kataloğuna bağlanılamadı. İnternet bağlantını kontrol edip tekrar dene.', lastUpdated: 'Son güncelleme', retry: 'Tekrar dene', refreshing: 'Güncellemeler kontrol edilirken kayıtlı katalog gösteriliyor…',
    back: 'Arşive dön', record: 'KAYIT', technical: 'Teknik özellikler', missingRecord: 'Kayıt bulunamadı', missingCached: 'Bu kayıt kaydedilen katalogda yok. Güncel kataloğu kontrol etmek için tekrar dene.', missing: 'Katalogda böyle bir kayıt yok.', fleetTitle: 'Filo karşılaştırması', compareIntro: '{n} katalog kaydını karşılaştır. Bilinmeyen değerler açıkça belirtilir.', missingCompare: 'İstenen kayıtlardan bir veya daha fazlasına ulaşılamıyor.', tableCaption: 'Yıldız gemilerinin teknik özellikleri', specification: 'Özellik', chooseValid: 'En az iki geçerli kayıt seç', chooseHint: 'Arşive dön ve karşılaştırmaya gemi ekle.',
    model: 'Model', manufacturer: 'Üretici', starship_class: 'Sınıf', cost_in_credits: 'Maliyet (kredi)', lengthField: 'Uzunluk (m)', max_atmosphering_speed: 'Atmosfer içi hız', crew: 'Mürettebat', passengers: 'Yolcu', cargo_capacity: 'Kargo kapasitesi (kg)', consumables: 'İkmal süresi', hyperdrive_rating: 'Hiper sürücü derecesi', MGLT: 'MGLT', unknown: 'Bilinmiyor', notApplicable: 'Uygulanamaz', none: 'Yok',
  },
}
const classes = {
  corvette:'korvet', 'star destroyer':'yıldız destroyeri', 'landing craft':'çıkarma gemisi', 'deep space mobile battlestation':'derin uzay mobil savaş istasyonu', 'light freighter':'hafif yük gemisi', 'assault starfighter':'taarruz tipi yıldız savaşçısı', starfighter:'yıldız savaşçısı', 'star dreadnought':'yıldız dretnotu', 'medium transport':'orta boy nakliye gemisi', 'patrol craft':'devriye gemisi', 'armed government transport':'silahlı devlet nakliye gemisi', 'escort ship':'refakat gemisi', 'star cruiser':'yıldız kruvazörü', 'space cruiser':'uzay kruvazörü', 'droid control ship':'droid kontrol gemisi', yacht:'yat', 'space transport':'uzay nakliye gemisi', 'diplomatic barge':'diplomatik taşıt', freighter:'yük gemisi', 'assault ship':'taarruz gemisi', 'capital ship':'ana savaş gemisi', transport:'nakliye gemisi', cruiser:'kruvazör',
}
export function translate(lang, key, vars = {}) { return (words[lang]?.[key] || words.en[key] || key).replace(/\{(\w+)\}/g, (_, name) => vars[name] ?? '') }
export function localizeField(lang, key, value) {
  const raw = field(value)
  if (/^unknown$/i.test(raw)) return translate(lang, 'unknown')
  if (/^not applicable$/i.test(raw)) return translate(lang, 'notApplicable')
  if (/^none$/i.test(raw)) return translate(lang, 'none')
  if (lang !== 'tr') return raw
  if (key === 'starship_class') return classes[raw.toLowerCase()] || raw
  if (key === 'consumables') return raw.replace(/\b(hours?|days?|weeks?|months?|years?)\b/gi, term => ({ hour: 'saat', day: 'gün', week: 'hafta', month: 'ay', year: 'yıl' })[term.toLowerCase().replace(/s$/, '')])
  if (['cost_in_credits','length','max_atmosphering_speed','crew','passengers','cargo_capacity','hyperdrive_rating','MGLT'].includes(key)) {
    const clean = raw.replace(/,/g, '')
    if (/^\d+(\.\d+)?$/.test(clean)) return Number(clean).toLocaleString('tr-TR', { maximumFractionDigits: 6 })
  }
  return raw
}
export function readLanguage() {
  try { const saved = window.localStorage.getItem(LANGUAGE_KEY); if (saved === 'en' || saved === 'tr') return saved } catch { /* no storage */ }
  return /^tr\b/i.test(window.navigator.language) ? 'tr' : 'en'
}
const LanguageContext = createContext()
export function LanguageProvider({ children }) {
  const [lang, setLanguage] = useState(readLanguage)
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = lang === 'tr' ? 'Yıldız Gemisi Arşivi · Star Wars' : 'Starship Archive · Star Wars Explorer'
    try { window.localStorage.setItem(LANGUAGE_KEY, lang) } catch { /* no storage */ }
  }, [lang])
  const value = useMemo(() => ({ lang, setLanguage, t: (key, vars) => translate(lang,key,vars), display: (key,value) => localizeField(lang,key,value) }), [lang])
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
export const useLanguage = () => useContext(LanguageContext)
