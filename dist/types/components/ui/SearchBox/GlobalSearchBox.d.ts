import React from 'react';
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
declare function GlobalSearchBox({ SuggestionList, requestType }: SearchBoxProps): React.JSX.Element;
export default GlobalSearchBox;
