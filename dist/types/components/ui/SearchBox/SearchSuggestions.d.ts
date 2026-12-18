import React from 'react';
import { ControllerStateAndHelpers } from 'downshift';
import { CustomSuggestionListProps } from '../AutoComplete/CustomSuggestionList';
import { Suggestion } from '../../../models/Autocomplete/Suggestion';
export interface SearchSuggestionsProps {
    /** The user entered search string in the autocomplete text input. */
    query: string;
    /** Downshift's render prop parameter. */
    downshift: ControllerStateAndHelpers<Suggestion>;
    onViewMatches: (downshift: ControllerStateAndHelpers<Suggestion>) => void;
    SuggestionList?: React.ComponentType<CustomSuggestionListProps>;
}
declare function SearchSuggestions({ query, downshift, onViewMatches, SuggestionList }: SearchSuggestionsProps): React.JSX.Element;
export default SearchSuggestions;
