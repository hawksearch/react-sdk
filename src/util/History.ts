/**
 * The browser history the search page uses: the search lives in the query string, and Back/Forward run it again.
 * (Replaces the `history` package.)
 */

/** Adds a history entry with this query string (e.g. `?keyword=drill`), keeping the path and hash. */
export function pushQueryString(search: string) {
	const query = search && search !== '?' ? (search.startsWith('?') ? search : '?' + search) : '';
	const url = location.pathname + query + location.hash;
	if (url !== location.pathname + location.search + location.hash) {
		window.history.pushState(window.history.state, '', url);
	}
}

/** Calls `listener` when the visitor goes Back or Forward. Returns a function that stops listening. */
export function onHistoryNavigation(listener: () => void): () => void {
	window.addEventListener('popstate', listener);
	return () => window.removeEventListener('popstate', listener);
}
