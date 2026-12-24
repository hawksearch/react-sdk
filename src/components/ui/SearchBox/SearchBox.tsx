import React from 'react';
import { ControllerStateAndHelpers } from 'downshift';

import { useHawksearch } from '../../StoreProvider';
import SearchBoxBase from './SearchBoxBase';
import { Product } from '../../../models/Autocomplete';
import { CustomSuggestionListProps } from '../AutoComplete/CustomSuggestionList';
import { RequestType } from '../../../models/Search/Request';

/**
 * This component is the search input box (with autosuggest) that should be utilized on search pages. For a simple
 * search input box that is meant to be used on non-search pages (or globally), see `GlobalSearchBox`.
 */

interface SearchBoxProps {
	SuggestionList?: React.ComponentType<CustomSuggestionListProps>;
	/**
	 * The kind of search this box runs (Smart Search), for example `'ConceptSearch'`. Default: the `requestType`
	 * setting, or a keyword search.
	 */
	requestType?: RequestType;
}

function SearchBox({ SuggestionList, requestType }: SearchBoxProps) {
	const { store, actor } = useHawksearch();

	function handleSubmit(event: React.KeyboardEvent<HTMLInputElement>, downshift: ControllerStateAndHelpers<Product>) {
		const keywordLength = event.currentTarget.value.trim().length;
		if (event.key === 'Enter' && keywordLength) {
			actor.setSearch(
				{
					Keyword: encodeURIComponent(event.currentTarget.value),
					IgnoreSpellcheck: false,
					RequestType: requestType,
				},
				true,
				true
			);
		}
	}

	// On Select view all matches from suggestion list
	function handleViewAllMatches(downshift: ControllerStateAndHelpers<Product>) {
		const { inputValue, closeMenu } = downshift;
		actor.setSearch(
			{
				PageId: undefined,
				CustomUrl: undefined,
				Keyword: inputValue || '',
				RequestType: requestType,
			},
			true,
			true
		);
		closeMenu();
	}

	return (
		<div className="hawk__searchBox">
			<SearchBoxBase
				onViewMatches={handleViewAllMatches}
				initialValue={store && store.pendingSearch ? store.pendingSearch.Keyword : ''}
				onSubmit={handleSubmit}
				SuggestionList={SuggestionList}
			/>
		</div>
	);
}

export default SearchBox;
