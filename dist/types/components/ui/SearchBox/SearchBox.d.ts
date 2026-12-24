import React from 'react';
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
declare function SearchBox({ SuggestionList, requestType }: SearchBoxProps): React.JSX.Element;
export default SearchBox;
