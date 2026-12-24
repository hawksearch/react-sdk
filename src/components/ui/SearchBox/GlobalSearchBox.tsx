import React from 'react';
import { ControllerStateAndHelpers } from 'downshift';

import { useHawkConfig } from '../../ConfigProvider';
import { Product } from '../../../models/Autocomplete';
import SearchBoxBase from './SearchBoxBase';
import { getSearchQueryString } from '../../../util/QueryString';
import { useHawksearch } from '../../StoreProvider';
import { CustomSuggestionListProps } from '../AutoComplete/CustomSuggestionList';
import { RequestType } from '../../../models/Search/Request';

interface SearchBoxProps {
	SuggestionList?: React.ComponentType<CustomSuggestionListProps>;
	/** The kind of search the search page runs (Smart Search), for example `'ConceptSearch'`. */
	requestType?: RequestType;
}

/**
 * This component is a simple search input box (with autosuggest) that can be placed globally throughout the site.
 * This search box is intended to be used on non-search pages. On search pages, the `SearchBox` component should be
 * used instead.
 */
function GlobalSearchBox({ SuggestionList, requestType }: SearchBoxProps) {
	const { config } = useHawkConfig();
	const { store } = useHawksearch();

	function redirectToPage(inputValue: string | null) {
		const query = getSearchQueryString({
			Keyword: inputValue || undefined,
			IndexName: config.indexName,
			Language: store.language || undefined,
			RequestType: requestType,
		});
		location.assign((config.searchPageUrl || '/search') + (query === '?' ? '' : query));
	}

	function handleSubmit(event: React.KeyboardEvent<HTMLInputElement>, downshift: ControllerStateAndHelpers<Product>) {
		const { inputValue } = downshift;

		if (event.key === 'Enter') {
			redirectToPage(inputValue);
		}
	}

	// On select view all matches from suggestions list
	function handleViewAllMatches(downshift: ControllerStateAndHelpers<Product>) {
		const { inputValue, closeMenu } = downshift;
		redirectToPage(inputValue);
		closeMenu();
	}

	return (
		<div className="hawk hawk__searchBox">
			<SearchBoxBase
				onSubmit={handleSubmit}
				onViewMatches={handleViewAllMatches}
				SuggestionList={SuggestionList}
			/>
		</div>
	);
}

export default GlobalSearchBox;
