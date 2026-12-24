# Changelog

## 2.0.3 (2026-12-24)

### New
- Smart Search: `RequestType` (`'DefaultSearch'`, `'ConceptSearch'`, `'UnifiedSearch'`, `'ImageSearch'`) and
  `ImageData` on the search request, a `requestType` setting (e.g. `'UnifiedSearch'` for every keyword search) and a
  `requestType` prop on `SearchBox` and `GlobalSearchBox`. The type is kept in the address (`requestType=…`, the same
  name Rapid UI uses), so Back, Forward and reload run the same kind of search.
- Image search: `imageToDataUrl(file)` turns a photo into the `ImageData` string and shrinks it to 1024 px first (the
  Search API refuses images over about 3 MB; phone photos are bigger). The image never goes in the address: it gets a
  short id there (`image=…`) and is kept in the tab's sessionStorage (the last five), so Back and reload work.

## 2.0.2 (2026-12-22)

### Fixed
- Instant Engage (`showSuggestionsOnFocus`) clicks were rejected by the Tracking API (HTTP 400). The trending-item
  click event had no `ItemId`: autocomplete answers have no `DocId`, so the ID now comes from the new
  `resultFields.id` field (default `id`, then `key`). The autocomplete click event was sent with an empty `Keyword`
  when nothing had been typed; it's now left out then, and the trending-item and trending-category events record
  those clicks.
- On phones the facet rail (z-index 100) showed through the HawkSearch Assistant window (z-index 50). It's now 40:
  still above the results.
- Next.js links from one search page address to another (e.g. from `/search?keyword=breaker` to the landing page
  `/search/lighting`) searched with the old address's keyword: React renders the new page before Next.js changes the
  address, and `Hawksearch` read the address while rendering. It now reads it once the page is committed.

## 2.0.1 (2026-12-19)

### Fixed
- Next.js and other server-rendered sites: `Hawksearch` rendered on the server, where it read the page address
  (`location` doesn't exist there) and made a random id; Next.js 16 stopped the build. It now renders in the browser
  only, and on the server renders nothing or the new `fallback` prop. Server HTML hydrates without mismatches. Sites
  rendered only in the browser see no change.
- Landing pages whose address lacks the Workbench's trailing slash (`/search/lighting`, Next.js's default) found
  nothing. An unknown landing page address is now tried once more with the slash added or removed.
- The page-load event was sent only once per browser tab, so client-side navigation (Next.js links) sent none for
  later pages. It is now sent once per page address.
- The widget id comes from React's `useId`.

## 2.0.0 (2026-12-18)

First release as `@hawksearch/react`, from `react-hawksearch` (tag `latest`). See [MIGRATING.md](MIGRATING.md).

### Changed
- Built with Vite and TypeScript: one ES module, one stylesheet (`@hawksearch/react/style.css`) and type definitions.
  React 18 or 19 is a peer dependency: the site's own copy is used.
- Dependencies cut to downshift, i18next and react-i18next. axios (security advisories), lodash, history, moment,
  rheostat, reactstrap, react-cookie, react-sticky and react-number-format are gone.
- `apiUrl` is required (e.g. `https://<engine>.searchapi-na.hawksearch.com`).
- Defaults: `searchPageUrl` `/search`, `siteDirectory` taken from it, `removeSearchParams` true (a new keyword starts
  a fresh search), `followRedirects` true, `updatePageMeta` true, `trackPageLoad` true, `negativeFacetValuePrefix` `-`.
- The Workbench-only parts (compare, pinning, index rebuild, auth token, preview data, `MessageBox`,
  `QueryStringListenerSF`) are removed; they stay in `react-hawksearch` for the Workbench.

### Added
- A default result card that works: a linked list item with title, image and optional description, fields found
  automatically or set with `resultFields`; `websiteUrl` for relative addresses.
- Tracking: page-load event on the search page and landing pages, click event from result cards (`useResultClick`,
  `trackResultClick`), events `add2cartmultiple`, `rate`, `recommendationclick`; events are sent with `keepalive`, so
  they arrive when the click opens another page.
- Landing pages: the Workbench heading above the results, page title and meta description set from it.
- `Results` shows the spelling notices ("Showing results for…", "Did you mean?") as buttons.
- Keyword redirects from the Workbench are followed.
- Stylesheet: two-column layout stacking on phones, tabs, floating suggestions, slider, spelling notices.
- Exports: types (`HawksearchConfig`, `ResultItemProps`, `SearchStore`, …), `RangeSlider`, `decodeEntities`,
  `resultField`, `absoluteUrl`, `withDefaults`, `isSearchPagePath`, `landingPageUrl`.

### Fixed
- Suggestions show without passing `SuggestionList`; they float over the page; product suggestions show their image
  and open the product even when the engine leaves `Url` empty; popular searches search for their text.
- A search box on other pages doesn't run a search on load; Enter and suggestions open the search page with the
  keyword encoded.
- A keyword typed on a landing page is kept on reload.
- Facets start folded on phones; the "Filter By" heading is a button.
- Slider facets no longer need extra setup (`rheostat/initialize`, `global`) and can't blank the page.
- A broken image shows a placeholder instead of a spinner forever.
- Facet labels and product names show HTML entities as text (`&amp;reg;` → ®) without rendering HTML.
- Hard-coded English goes through i18next; `<option selected>` warnings; `console.log` in the suggestion list.
