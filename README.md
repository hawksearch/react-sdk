# HawkSearch React SDK

React components for a HawkSearch search page on your website: search box with suggestions, facets, results, tabs,
landing pages, spelling suggestions and tracking.

- **Docs and working examples:** https://hawksearch-react-sdk.vercel.app
- **Package:** `@hawksearch/react` · React 18 or 19 · TypeScript types included · Apache-2.0
- **Coming from `react-hawksearch`?** See [MIGRATING.md](MIGRATING.md). Changes are listed in
  [CHANGELOG.md](CHANGELOG.md).

## Install

```sh
npm install github:hawksearch/react-sdk#v2.0.3
```

The package is installed from this repository (tag `v2.0.3`), under the name `@hawksearch/react`.

## A search page

```jsx
import { Hawksearch, QueryStringListener, SearchBox, FacetRail, Results } from '@hawksearch/react';
import '@hawksearch/react/style.css';

const config = {
	clientGuid: '<your engine Client GUID>',
	apiUrl: 'https://<engine>.searchapi-na.hawksearch.com',
	trackEventUrl: 'https://<engine>.tracking-na.hawksearch.com/api/trackevent',
	searchPageUrl: '/search', // the default
};

export default function SearchPage() {
	return (
		<Hawksearch config={config}>
			<QueryStringListener />
			<div className="hawk">
				<div className="hawk__header">
					<SearchBox />
				</div>
				<div className="hawk__body">
					<FacetRail />
					<Results />
				</div>
			</div>
		</Hawksearch>
	);
}
```

- Addresses under the search page are landing pages: `/search/lighting/` shows the Workbench landing page
  `/lighting/` (heading, page title and meta description included).
- The search page sends HawkSearch's page-load event, every search sends the search event, and the result cards send
  the click event. Leave out `trackEventUrl` to send nothing.
- A search box on every other page: `<Hawksearch config={config}><GlobalSearchBox /></Hawksearch>`. Enter or a
  suggestion opens the search page.

## Next.js and other server-rendered sites

Put the search page in a client component (`'use client'` at the top of the file) and use the components as above.
`Hawksearch` renders in the browser only: on the server it renders nothing, or its `fallback`:

```jsx
<Hawksearch config={config} fallback={<p>Loading search…</p>}>
```

Landing page addresses work with or without the trailing slash (`/search/lighting` and `/search/lighting/`), so
Next.js's default address style needs no setting. Results are fetched in the browser: landing pages you want search
engines to index need their content rendered on the server.

The Client GUID is the engine's public search key and fine in browser code. Never put an indexing or dashboard API key
in front-end code.

## Smart Search

Concept, Unified and image search need to be turned on for the engine. Then:

```jsx
// Unified Search for every keyword search
<Hawksearch config={{ ...config, requestType: 'UnifiedSearch' }}>

// or one search box with its own kind of search
<SearchBox requestType="ConceptSearch" />

// image search: shrink the photo, then search with it
import { imageToDataUrl, useHawksearch } from '@hawksearch/react';

const { actor } = useHawksearch();
const imageData = await imageToDataUrl(file); // from <input type="file" accept="image/*">
actor.setSearch({ RequestType: 'ImageSearch', ImageData: imageData }, true, true);
```

Concept and image searches return about ten items on one page. Facets work with all of them.

## Your own result card

```jsx
import { ResultImage, useResultClick, decodeEntities } from '@hawksearch/react';

function ProductCard({ item }) {
	const url = item.getDocumentValue('url');
	const onClick = useResultClick(item, url); // sends the click event
	return (
		<li className="hawk-results__item" onClick={onClick}>
			<a className="hawk-results__item-link" href={url}>
				<ResultImage item={item} />
				<div className="hawk-results__item-name">{decodeEntities(item.getDocumentValue('name'))}</div>
			</a>
		</li>
	);
}

<Results ResultItem={ProductCard} />;
```

Or keep the SDK's card and point it at your fields:
`resultFields: { title: 'name', url: 'url', image: 'imageurl', description: 'brand' }`.

## Developing the SDK

```sh
npm install
npm run check:types   # TypeScript
npm test              # Vitest
npm run build         # dist/index.js, dist/style.css, dist/types
```

`dist/` is committed: it is what `npm install github:hawksearch/react-sdk#<tag>` installs. Build before you commit
and tag a release.

This repository started from [hawksearch/react-hawksearch](https://github.com/hawksearch/react-hawksearch) at its
`latest` tag (`039af09`, May 2023), history included. That repository stays with the Workbench's search Preview.
