import React from 'react';
import { useTranslation } from 'react-i18next';
import { useHawksearch } from '../../StoreProvider';

/**
 * The heading above the results: the landing page's heading (PageHeading from the Workbench) on a landing page,
 * "Search Results for <keyword>" on a keyword search, nothing otherwise.
 */
function SearchResultsLabel() {
	const {
		store: { pendingSearch, searchResults },
	} = useHawksearch();
	const { t } = useTranslation();

	const keyword = (searchResults && searchResults.AdjustedKeyword) || pendingSearch.Keyword || '';
	let decoded = keyword;
	try {
		decoded = decodeURIComponent(keyword);
	} catch {
		// a keyword with a lone "%": show it as typed
	}

	if (pendingSearch.Keyword) {
		return (
			<div className="hawk-facet-rail__results-label">
				<h3>{t('Search Results for') + ' ' + decoded}</h3>
			</div>
		);
	}
	if (searchResults && searchResults.PageHeading) {
		return (
			<div className="hawk-facet-rail__results-label hawk-landing-page__heading">
				<h1>{searchResults.PageHeading}</h1>
			</div>
		);
	}
	return null;
}

export default SearchResultsLabel;
