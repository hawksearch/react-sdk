import { useEffect } from 'react';

import { useHawksearch } from './StoreProvider';
import { onHistoryNavigation, pushQueryString } from '../util/History';
import { parseSearchQueryString, getSearchQueryString } from '../util/QueryString';

/**
 * Keeps the search in the address (keyword, facets, sort, page) and runs it again when the visitor goes Back or
 * Forward. Use it once, on the search page.
 */
function QueryStringListener() {
	const { store, actor } = useHawksearch();

	useEffect(() => {
		return onHistoryNavigation(() => {
			actor.setSearch(
				parseSearchQueryString(location.search),
				// this search comes from history: don't push another entry
				/*doHistory*/ false
			);
		});
	});

	useEffect(() => {
		// record the new search in the address
		if (store.doHistory) {
			pushQueryString(getSearchQueryString(store.pendingSearch));
		}
	}, [store.pendingSearch]);

	return null;
}

export default QueryStringListener;
