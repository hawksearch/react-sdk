import React from 'react';
import { CustomSuggestionListProps } from '../AutoComplete/CustomSuggestionList';
interface SearchBoxProps {
    SuggestionList?: React.ComponentType<CustomSuggestionListProps>;
}
/**
 * This component is a simple search input box (with autosuggest) that can be placed globally throughout the site.
 * This search box is intended to be used on non-search pages. On search pages, the `SearchBox` component should be
 * used instead.
 */
declare function GlobalSearchBox({ SuggestionList }: SearchBoxProps): React.JSX.Element;
export default GlobalSearchBox;
