import images from '../json/images.json'

// Original links retained only when the visible artwork plausibly matches the record.
// These are third-party links, not redistributed assets. Known mismatches and the
// unavailable ARC-170 link deliberately fall back to our own schematic.
const excluded = new Set(['Star Destroyer','Death Star','X-wing','Slave 1','B-wing','Republic Cruiser','Naboo fighter','Jedi starfighter','V-wing','Imperial shuttle','Banking clan frigte','arc-170'])
export function artworkUrl(name) {
  if (excluded.has(name)) return null
  const url = images.find(image => image.name === name)?.img
  return typeof url === 'string' && url.startsWith('https://') ? url : null
}

// Compact original vector profiles; not official technical drawings. Shapes are
// individually drawn from general silhouettes with distinct registry identifiers.
const profiles = {
  'CR90 corvette': '<path d="M44 104H124L144 80H179L192 94H236V146H192L179 160H144L124 140H44Z"/><rect x="220" y="83" width="64" height="74" rx="9"/><path d="M236 73v94M256 73v94M276 73v94"/>',
  'Star Destroyer':'<path d="M30 120L275 42L255 108L282 120L255 132L275 198Z"/><path d="M30 120H263M144 84L223 70V170L144 156Z"/><rect x="208" y="102" width="38" height="36"/>',
  'Death Star':'<circle cx="165" cy="120" r="88"/><ellipse cx="137" cy="85" rx="36" ry="27"/><path d="M83 150Q165 173 249 150M137 58L137 112M103 85H170"/>',
  'X-wing':'<path d="M39 120L131 107L202 38L242 50L194 111L287 105V135L194 129L242 190L202 202L131 133Z"/><path d="M85 111L85 129M200 50L222 36M200 190L222 204"/><ellipse cx="145" cy="120" rx="14" ry="9"/>',
  'Millennium Falcon':'<path d="M58 75Q92 29 166 38Q251 45 271 120Q250 195 165 202Q91 211 58 164L125 147L125 93Z"/><path d="M125 93L42 93L42 147L125 147M212 86L285 63L294 83L261 106"/><circle cx="176" cy="120" r="29"/>',
  'Y-wing':'<path d="M32 120L94 102H150V138H94Z"/><path d="M126 102V58H252V84H150V156H252V182H126V138"/><rect x="233" y="46" width="48" height="50" rx="8"/><rect x="233" y="144" width="48" height="50" rx="8"/>',
  Executor:'<path d="M22 120L300 54L273 114L300 186Z"/><path d="M22 120H282M110 100L254 70V170L110 140Z"/><path d="M153 91L267 84M153 149L267 156"/>',
  'Rebel transport':'<path d="M37 120Q68 51 159 53Q252 52 290 120Q250 188 159 187Q68 188 37 120Z"/><path d="M73 120H264M95 84L113 156M145 73V167M190 74V166M231 89L213 151"/>',
  'TIE Advanced x1':'<circle cx="165" cy="120" r="31"/><path d="M135 120H86L56 70L44 120L56 170L86 120M195 120H244L274 70L286 120L274 170L244 120"/><circle cx="165" cy="120" r="16"/>',
  'Sentinel-class landing craft':'<path d="M45 120L103 102L151 100L213 42L242 67L194 117L248 180L220 198L153 140H103Z"/><path d="M153 100V37H176V100M109 105V135"/>',
  'Slave 1':'<path d="M91 185L65 134Q48 98 79 58L132 40Q215 35 251 80L263 120L234 166L179 177Z"/><path d="M99 70L147 42L187 94L205 155L153 171Z"/><ellipse cx="133" cy="119" rx="25" ry="15"/>',
  'B-wing':'<path d="M50 120L287 109L297 131L50 139Z"/><path d="M111 121L132 49L155 49L150 120M165 122L194 190L215 190L205 124"/><circle cx="73" cy="120" r="18"/>',
  'Republic Cruiser':'<path d="M26 120L102 85H215L286 106V134L215 155H102Z"/><path d="M96 91L158 101H234M96 149L158 139H234M236 87V153"/><rect x="250" y="98" width="30" height="44"/>',
  'Droid control ship':'<circle cx="166" cy="120" r="35"/><path d="M166 40A80 80 0 1 1 166 200V167A47 47 0 1 0 166 73Z"/><path d="M131 120H85M201 120H247"/>',
  'Calamari Cruiser':'<path d="M25 120Q76 54 166 57Q270 58 301 120Q259 181 166 184Q76 185 25 120Z"/><ellipse cx="135" cy="120" rx="57" ry="36"/><ellipse cx="234" cy="120" rx="24" ry="53"/>',
  'Naboo fighter':'<path d="M31 120L132 106L177 55L235 62L222 106L286 111V129L222 134L235 178L177 185L132 134Z"/><path d="M178 65L195 53M178 175L195 187"/><ellipse cx="155" cy="120" rx="18" ry="10"/>',
  'A-wing':'<path d="M43 120L228 50L272 81L251 120L272 159L228 190Z"/><path d="M96 120L231 96V144Z"/><ellipse cx="180" cy="120" rx="22" ry="12"/>',
  'Naboo Royal Starship':'<path d="M21 120Q81 111 118 92L188 60L298 120L188 180L118 148Q81 129 21 120Z"/><path d="M89 120H276M186 68L208 106L268 120L208 134L186 172"/>',
  'AA-9 Coruscant freighter':'<path d="M44 101L92 73H236L282 105V151L236 169H92L44 145Z"/><path d="M101 78V164M154 78V164M205 78V164M245 83V157"/><ellipse cx="60" cy="123" rx="22" ry="31"/>',
  Scimitar:'<path d="M25 120L163 98L221 48L245 67L231 102L298 120L231 138L245 173L221 192L163 142Z"/><path d="M88 120H289M188 92L204 120L188 148"/>',
  'J-type diplomatic barge':'<path d="M29 120L127 102L214 57L283 84L263 120L283 156L214 183L127 138Z"/><path d="M141 103L242 89L232 120L242 151L141 137"/>',
  'Trade Federation cruiser':'<circle cx="164" cy="120" r="37"/><path d="M125 43A88 88 0 1 0 125 197L142 165A52 52 0 1 1 142 75ZM203 43A88 88 0 1 1 203 197L186 165A52 52 0 1 0 186 75Z"/>',
  'Republic attack cruiser':'<path d="M30 120L264 51L288 84L249 120L288 156L264 189Z"/><path d="M46 120H269M136 89L250 68V172L136 151Z"/><path d="M184 111H232V129H184Z"/>',
  'Theta-class T-2c shuttle':'<path d="M46 120L132 101L189 38L225 58L169 117L239 183L210 201L132 139Z"/><path d="M147 101L154 41H177L177 87"/>',
  'Jedi starfighter':'<path d="M34 120L247 62L274 92L250 120L274 148L247 178Z"/><path d="M97 120L223 95V145Z"/><circle cx="207" cy="120" r="13"/>',
  'V-wing':'<path d="M56 120L145 98L202 43L229 63L200 110L286 120L200 130L229 177L202 197L145 142Z"/><path d="M168 100V140M203 69L218 52M203 171L218 188"/>',
  'H-type Nubian yacht':'<path d="M25 120Q139 61 222 82L296 120L222 158Q139 179 25 120Z"/><path d="M68 120H283M151 88L194 120L151 152"/>',
  'Republic Assault ship':'<path d="M35 120L257 64L291 104V136L257 176Z"/><path d="M104 120L242 84V156Z"/><rect x="227" y="109" width="50" height="22"/>',
  'Solar Sailer':'<ellipse cx="218" cy="120" rx="57" ry="27"/><path d="M176 120L45 48L70 120L45 192Z"/><path d="M70 120L176 120M95 74V166M130 96V144"/>',
  'Belbullab-22 starfighter':'<path d="M38 120L134 94L218 64L260 88L240 120L260 152L218 176L134 146Z"/><path d="M150 91L213 80L213 160L150 149Z"/><ellipse cx="228" cy="120" rx="22" ry="13"/>',
  'Naboo star skiff':'<path d="M24 120L121 101L220 67L299 120L220 173L121 139Z"/><path d="M83 120H275M224 78L247 120L224 162"/>',
  'Jedi Interceptor':'<path d="M71 120L145 97L214 62L270 90L230 120L270 150L214 178L145 143Z"/><path d="M186 88V152M240 87L253 109M240 153L253 131"/><ellipse cx="181" cy="120" rx="23" ry="16"/>',
  'arc-170':'<path d="M30 120L119 101L180 53L242 53L216 103L286 103V137H216L242 187H180L119 139Z"/><path d="M140 103L206 102M140 137L206 138"/><ellipse cx="155" cy="120" rx="23" ry="11"/>',
  'Imperial shuttle':'<path d="M48 120L127 104L194 42L223 64L167 119L223 176L194 198L127 136Z"/><path d="M124 104L140 28H168V100M127 120H211"/>',
  'EF76 Nebulon-B escort frigate':'<path d="M34 105L77 74L113 91V109H241L280 91V149L241 131H113V168L75 184L34 142Z"/><path d="M77 79V180M128 112H234M128 128H234"/>',
  'Banking clan frigte':'<path d="M27 120L80 87L149 102L245 72L290 120L245 168L149 138L80 153Z"/><path d="M98 109L226 109V131H98M230 81V159"/>',
}
const defaultProfile = '<path d="M30 120L132 83L241 70L289 120L241 170L132 157Z"/><ellipse cx="166" cy="120" rx="35" ry="20"/>'
export function schematicUrl(ship) {
  const profile = profiles[ship.name] || defaultProfile
  const id = /^\d+$/.test(ship.id) ? ship.id.padStart(3,'0') : '—'
  const hue = 175 + (Number(ship.id) || 1) % 50
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 240"><defs><linearGradient id="bg" x2="1" y2="1"><stop stop-color="#1c344b"/><stop offset="1" stop-color="#060b15"/></linearGradient><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#365471" stroke-opacity=".45" stroke-width=".7"/></pattern><linearGradient id="hull" x2="0" y2="1"><stop stop-color="hsl(${hue},44%,42%)"/><stop offset="1" stop-color="#0b1b2b"/></linearGradient></defs><rect width="330" height="240" fill="url(#bg)"/><rect width="330" height="240" fill="url(#grid)"/><circle cx="165" cy="120" r="96" fill="none" stroke="#68839c" stroke-dasharray="4 7" stroke-opacity=".5"/><g fill="url(#hull)" stroke="hsl(${hue},62%,77%)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${profile}</g><path d="M14 16H48M14 16V50M316 224H282M316 224V190" fill="none" stroke="#f3c970" stroke-width="2"/><text x="16" y="230" fill="#c2d4e5" font-family="monospace" font-size="11">SW / ${id}</text></svg>`
  return `data:image/svg+xml,${encodeURIComponent(svg)}`
}
