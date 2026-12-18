/**
 * The browser history the search page uses: the search lives in the query string, and Back/Forward run it again.
 * (Replaces the `history` package.)
 */
/** Adds a history entry with this query string (e.g. `?keyword=drill`), keeping the path and hash. */
export declare function pushQueryString(search: string): void;
/** Calls `listener` when the visitor goes Back or Forward. Returns a function that stops listening. */
export declare function onHistoryNavigation(listener: () => void): () => void;
