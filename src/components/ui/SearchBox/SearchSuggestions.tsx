import { Category, Product, Response } from '../../../models/Autocomplete';
import React, { useEffect, useState } from 'react';

import { ControllerStateAndHelpers } from 'downshift';
import { CustomSuggestionListProps } from '../AutoComplete/CustomSuggestionList';
import HawkClient, { isAbortError } from '../../../net/HawkClient';
import SearchSuggestionsList from './SearchSuggestionsList';
import { Suggestion } from '../../../models/Autocomplete/Suggestion';
import { useHawkConfig } from '../../ConfigProvider';
import { useHawksearch } from '../../StoreProvider';

interface ClientData {
	VisitorId: string;
	VisitId: string;
	UserAgent: string;
	Custom?: {
		language: string;
	};
}

export interface SearchSuggestionsProps {
	/** The user entered search string in the autocomplete text input. */
	query: string;

	/** Downshift's render prop parameter. */
	downshift: ControllerStateAndHelpers<Suggestion>;

	onViewMatches: (downshift: ControllerStateAndHelpers<Suggestion>) => void;
	SuggestionList?: React.ComponentType<CustomSuggestionListProps>;
}

function SearchSuggestions({ query, downshift, onViewMatches, SuggestionList }: SearchSuggestionsProps) {
	const { config } = useHawkConfig();
	const {
		store,
		actor: { getClientData },
	} = useHawksearch();

	const client = new HawkClient(config);

	const [results, setResults] = useState({} as Response);
	const [isLoading, setIsLoading] = useState(false);

	// debounce the input search string so that we only do an autocomplete query every so often
	useEffect(() => {
		// default to 200ms if not specified
		const debounceMs = config.autocompleteDebounce || 200;

		const controller = new AbortController();
		const timeout = setTimeout(() => doAutocomplete(query, controller.signal), debounceMs);

		return () => {
			controller.abort();
			clearTimeout(timeout);
		};
	}, [query, config.autocompleteDebounce]);

	/**
	 * Performs an autocomplete request to the Hawk API and populates the result set of this component.
	 * @param input The user entered search string that results will be autocompleted for.
	 */
	async function doAutocomplete(input: string, signal?: AbortSignal) {
		// if (!input.trim().length) {
		// 	return;
		// }
		setIsLoading(true);

		let response: Response | null = null;

		try {
			response = await client
				.autocomplete(
					{
						ClientGuid: config.clientGuid,
						Keyword: input,
						IndexName: config.indexName,
						DisplayFullResponse: true,
						FacetSelections: store.pendingSearch.FacetSelections,
						ClientData: getClientData(),
					},
					signal
				)
				.then((o) => new Response(o));
		} catch (error) {
			if (isAbortError(error)) {
				// if the request was cancelled, it's because this component was updated
				return;
			}

			console.error('Autocomplete request error:', error);
		}

		setIsLoading(false);

		if (response) {
			setResults(response);
		}
	}

	return (
		<div className="autosuggest-menu">
			<SearchSuggestionsList
				onViewMatches={onViewMatches}
				downshift={downshift}
				isLoading={isLoading}
				searchResults={results}
				SuggestionList={SuggestionList}
			/>
		</div>
	);
}

export default SearchSuggestions;
