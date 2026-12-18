import React from 'react';
import { ControllerStateAndHelpers } from 'downshift';

import { Response } from '../../../models/Autocomplete';
import { Suggestion } from '../../../models/Autocomplete/Suggestion';
import CustomSuggestionList, { CustomSuggestionListProps } from '../AutoComplete/CustomSuggestionList';

export interface SearchSuggestionsListProps {
	isLoading: boolean;
	searchResults: Response;
	downshift: ControllerStateAndHelpers<Suggestion>;
	onViewMatches: (downshift: ControllerStateAndHelpers<Suggestion>) => void;
	SuggestionList?: React.ComponentType<CustomSuggestionListProps>;
}

function SearchSuggestionsList({
	isLoading,
	searchResults,
	downshift,
	onViewMatches,
	SuggestionList = CustomSuggestionList,
}: SearchSuggestionsListProps) {
	const { Popular: popular, Categories: categories, Products: products, Content: content } = searchResults;

	// SuggestionList defaults to the SDK's CustomSuggestionList: the box shows suggestions without any setup
	return (
		<SuggestionList
			isLoading={isLoading}
			downshift={downshift}
			searchResults={searchResults}
			onViewMatches={onViewMatches}
		/>
	);
}

export default SearchSuggestionsList;
