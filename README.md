# Starship Archive

An independent Star Wars fan project exploring starship records from [SWAPI](https://swapi.info/). This React application provides a responsive data explorer instead of a simple API list.

## Features

- Full-catalog search across name, model, manufacturer and class; class filters and numeric sorting with unknown values handled explicitly.
- Client-side pagination and URL-backed search/filter/sort/page state for shareable views.
- Persistent local favorites and side-by-side comparison of up to three records, with direct comparison links.
- Direct detail routes, including page reload and missing-record handling.
- Single catalog request, abort/timeout handling, retry, sanitized data normalization and saved-catalog fallback if the API fails.
- Accessible native controls, reduced-motion support and a responsive layout. Visual catalog cards use original CSS graphics rather than fetching third-party artwork.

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

Tests mock network responses rather than depending on live upstream availability. Only the external API's catalog data is used at runtime; no API keys or backend are needed. Netlify SPA redirects are included for direct routes.

## Stack

React 18, React Router, native Fetch API, Context API, CSS, Create React App and React Testing Library. Star Wars names and catalog data belong to their respective owners; this project is unofficial and unaffiliated.
