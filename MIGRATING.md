# Moving from react-hawksearch to @hawksearch/react 2.0

1. **Install:** `npm uninstall react-hawksearch` and `npm install github:hawksearch/react-sdk#v2.0.2`.
2. **Imports:** `from 'react-hawksearch'` → `from '@hawksearch/react'`. Styles:
   `import 'react-hawksearch/dist/esm/react-hawksearch.css'` → `import '@hawksearch/react/style.css'`.
3. **Remove the workarounds** the old package needed:
   - Vite `resolve.dedupe` for React and `define: { global: 'globalThis' }`;
   - `import 'rheostat/initialize'` and the rheostat stylesheet;
   - `SuggestionList={CustomSuggestionList}` on search boxes (now the default);
   - `initialSearch={{}}` on a search box for other pages;
   - your own page-load tracking (`TrackingEvent.track('pageload', …)`), landing page heading, page title and meta
     description code;
   - `<AdjustedKeyword />` and `<AutoCorrectSuggestion />` next to `Results` (`Results` shows them now; keep them only
     if you don't use `Results`);
   - CSS for the two-column layout, tabs and list bullets;
   - code that folds the filters on phones;
   - `declare module 'react-hawksearch'` (types are included).
4. **Configuration:**
   - `apiUrl` is required.
   - `removeSearchParams` is now true by default: a new keyword clears facets and the page. Set it to false for the
     old behaviour.
   - `searchPageUrl` defaults to `/search` and `siteDirectory` to the same path.
   - `enableTrackEvent` defaults to true when `trackEventUrl` is set. `trackPageLoad: false` stops the page-load event.
   - `dashboardUrl` is no longer needed.
5. **Result cards:** the SDK's card now links to the item and sends the click event. In your own card, call
   `useResultClick(item, url)` in place of `TrackingEvent.track('click', …)`, or keep your code: it still works.
   `ResultItemProps` is a type: `import type { ResultItemProps } from '@hawksearch/react'`.
6. **Removed:** `CompareItems`, `MessageBox`, `AuthToken`, `QueryStringListenerSF`, and the Workbench preview options.
   `RedirectURLListener` is only needed with `followRedirects: false`.
