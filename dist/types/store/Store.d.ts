import { ClientSelections } from './ClientSelections';
import { Facet, Value } from '../models/Facets';
import { Request, Response } from '../models/Search';
export declare enum FacetSelectionState {
    /** The facet value is not selected. */
    NotSelected = 0,
    /** The facet value is selected. */
    Selected = 1,
    /** The facet value is selected, but negated. */
    Negated = 2
}
export interface SelectionInfo {
    /** The facet value selection state. */
    state: FacetSelectionState;
    /**
     * If the facet value is `FacetSelectionState.Selected` or `FacetSelectionState.Negated`, this is the value of
     * the facet value. For negated facet values this will be prefixed with the negation character `'-'`.
     */
    selectedValue?: string;
    /**
     * If the facet value is `FacetSelectionState.Selected` or `FacetSelectionState.Negated`, this is the index
     * into the `pendingSearch.FacetSelections[facetName]` array for this facet value.
     */
    selectionIndex?: number;
}
export declare class SearchStore {
    /** This represents the next search request that will be executed. */
    pendingSearch: Partial<Request>;
    /**
     * Whether or not the next search request will perform history actions (pushing the search into browser
     * history).
     */
    doHistory: boolean;
    /** Whether or not a search request is waiting for completion. */
    isLoading: boolean;
    /** The prefix the engine uses for excluded facet values (config `negativeFacetValuePrefix`). */
    negativeFacetValuePrefix: string;
    /** The results of the last search request, if one has been performed. Otherwise, `undefined`. */
    searchResults?: Response;
    requestError: boolean;
    language?: string | null | undefined;
    constructor(initial?: Partial<SearchStore>);
    /**
     * Returns whether or not this is the initial load of the search results.
     */
    get isInitialLoad(): boolean;
    /**
     * Determines whether or not the given facet and facet value is selected, and returns info regarding the selection.
     * @param facet The facet for which the facet value will be checked for selection.
     * @param facetValue The facet value that will be checked for selection.
     */
    isFacetSelected(facet: Facet | string, facetValue: Value | string, symbolForNegate?: string): SelectionInfo;
    /**
     * Returns an object containing the selections that have been made in both the next search request and also
     * in the previous search request. This should be used when iterating selections instead of pulling the values
     * out from the search result or pending search - as this will merge the values together and provide an accurate
     * view of all facet selections.
     */
    get facetSelections(): ClientSelections;
    private findMatchingValue;
}
