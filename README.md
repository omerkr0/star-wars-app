# Starship Archive

An independent Star Wars fan project exploring starship records from [SWAPI](https://swapi.info/). This React application provides a responsive data explorer instead of a simple API list.

## Features

- Full-catalog search across name, model, manufacturer and class; class filters and numeric sorting with unknown values handled explicitly.
- Client-side pagination and URL-backed search/filter/sort/page state for shareable views.
- Persistent local favorites and side-by-side comparison of up to three records, with direct comparison links.
- Direct detail routes, including page reload and missing-record handling.
- Single catalog request, abort/timeout handling, retry, sanitized data normalization and saved-catalog fallback if the API fails.
- Accessible native controls, reduced-motion support and a responsive layout. English and Turkish UI, saved language choice, the original Star Wars logo, ship artwork with local illustrated fallback, and responsive visuals for comparisons.

## Run locally

```sh
npm ci
npm start
```

Open http://localhost:3000. Internet access to SWAPI is required on first successful catalog load. Subsequent failed refreshes can display the last successful local catalog, explicitly marked as saved data. Favorites stay in the current browser, with no accounts or server-side persistence.

## Test and build

```sh
CI=true npm test -- --watchAll=false --runInBand
npm run build
```

Tests mock network responses rather than depending on live upstream availability. No API keys or backend are needed. The original repository’s third-party artwork URLs are reused where available and visually plausible; known broken or mismatched mappings use original, clearly labeled illustrative schematics. No third-party artwork is downloaded or redistributed with this source. If linked artwork fails or is slow, the SVG schematic remains visible immediately. Proper ship and manufacturer names remain unchanged across languages; controls, metadata labels, common class names and units are localized. The UI defaults to browser language (Turkish when applicable, English otherwise) and remembers the selection in local storage. Netlify SPA redirects are included for direct routes.

## Stack

React 18, React Router, native Fetch API, Context API, CSS, Create React App and React Testing Library. Star Wars names and catalog data belong to their respective owners; this project is unofficial and unaffiliated.
