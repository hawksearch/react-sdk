import React from 'react';
import { ControllerStateAndHelpers } from 'downshift';
import { Suggestion } from '../../../models/Autocomplete/Suggestion';
import { AutocompleteResponse } from '../../../models/Autocomplete/AutocompleteResponse';
export interface CustomSuggestionListProps {
    downshift: any;
    searchResults: AutocompleteResponse;
    onViewMatches: (downshift: ControllerStateAndHelpers<Suggestion>) => void;
    isLoading: boolean;
}
declare function CustomSuggestionList({ downshift, searchResults, onViewMatches, isLoading }: CustomSuggestionListProps): React.JSX.Element;
export default CustomSuggestionList;
