import React from 'react';
import { CustomSuggestionListProps } from '../AutoComplete/CustomSuggestionList';
/**
 * This component is the search input box (with autosuggest) that should be utilized on search pages. For a simple
 * search input box that is meant to be used on non-search pages (or globally), see `GlobalSearchBox`.
 */
interface SearchBoxProps {
    SuggestionList?: React.ComponentType<CustomSuggestionListProps>;
}
declare function SearchBox({ SuggestionList }: SearchBoxProps): React.JSX.Element;
export default SearchBox;
