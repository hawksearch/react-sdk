import React from 'react';
import { ControllerStateAndHelpers } from 'downshift';
import { Suggestion } from '../../../models/Autocomplete/Suggestion';
import { CustomSuggestionListProps } from '../AutoComplete/CustomSuggestionList';
export interface SearchBoxBaseProps {
    initialValue?: string;
    onSubmit: (event: React.KeyboardEvent<HTMLInputElement>, downshift: ControllerStateAndHelpers<Suggestion>) => void;
    onViewMatches: (downshift: ControllerStateAndHelpers<Suggestion>) => void;
    SuggestionList?: React.ComponentType<CustomSuggestionListProps>;
}
declare function SearchBoxBase({ initialValue, onSubmit, onViewMatches, SuggestionList }: SearchBoxBaseProps): React.JSX.Element;
export default SearchBoxBase;
