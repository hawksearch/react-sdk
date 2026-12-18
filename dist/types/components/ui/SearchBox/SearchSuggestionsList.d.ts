import React from 'react';
import { ControllerStateAndHelpers } from 'downshift';
import { Response } from '../../../models/Autocomplete';
import { Suggestion } from '../../../models/Autocomplete/Suggestion';
import { CustomSuggestionListProps } from '../AutoComplete/CustomSuggestionList';
export interface SearchSuggestionsListProps {
    isLoading: boolean;
    searchResults: Response;
    downshift: ControllerStateAndHelpers<Suggestion>;
    onViewMatches: (downshift: ControllerStateAndHelpers<Suggestion>) => void;
    SuggestionList?: React.ComponentType<CustomSuggestionListProps>;
}
declare function SearchSuggestionsList({ isLoading, searchResults, downshift, onViewMatches, SuggestionList, }: SearchSuggestionsListProps): React.JSX.Element;
export default SearchSuggestionsList;
