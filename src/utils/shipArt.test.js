import images from '../json/images.json'
import { artworkUrl, schematicUrl } from './shipArt'
import { localizeField, translate } from '../i18n/LanguageContext'

test('all 36 catalog names have unique original local vector diagrams', () => {
  const urls = images.map(({name},index) => schematicUrl({name,id:String(index+1)}))
  expect(urls).toHaveLength(36)
  expect(new Set(urls).size).toBe(36)
  expect(urls.every(url => url.startsWith('data:image/svg+xml,') && decodeURIComponent(url).includes('<svg'))).toBe(true)
})
test('known wrong and broken source links are excluded while valid links are retained', () => {
  expect(artworkUrl('X-wing')).toBeNull()
  expect(artworkUrl('Death Star')).toBeNull()
  expect(artworkUrl('arc-170')).toBeNull()
  expect(artworkUrl('TIE Advanced x1')).toContain('https://')
  expect(images.filter(value => artworkUrl(value.name)).length).toBe(24)
})
test('Turkish field labels and values preserve names, localize data and unknown states', () => {
  expect(localizeField('tr','starship_class','Starfighter')).toBe('yıldız savaşçısı')
  expect(localizeField('tr','consumables','2 years')).toBe('2 yıl')
  expect(localizeField('tr','length','1,200')).toBe('1.200')
  expect(localizeField('tr','model','n/a')).toBe('Uygulanamaz')
  expect(localizeField('tr','model','unknown')).toBe('Bilinmiyor')
  expect(localizeField('tr','manufacturer','Kuat Drive Yards')).toBe('Kuat Drive Yards')
  expect(translate('tr','page',{page:2,total:5})).toBe('2 / 5. sayfa')
})
