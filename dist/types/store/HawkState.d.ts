import { Facet, Value } from '../models/Facets';
import { SearchStore } from './Store';
import { Request } from '../models/Search';
interface ClientData {
    VisitorId: string;
    VisitId: string;
    UserAgent: string;
    Custom?: {
        language: string;
    };
}
export interface SearchActor {
    /**
     * Performs a search with the currently configured pending search request. This usually doesn't need to be
     * called directly: changing the pending search with `setSearch` runs it.
     * @param signal Cancels the request.
     */
    search(signal?: AbortSignal): Promise<void>;
    /**
     * Configures the next search request that will be executed. This will also execute a search in response to
     * the next search request changing.
     * @param search The partial search request object. Merged with the previous request, unless `fromInput` and
     * 				the configuration's `removeSearchParams` (default) start a fresh search.
     * @param doHistory Whether or not this search request will push a history entry into the browser. If
     * 					not specified, the default is `true`.
     * @param fromInput True for a keyword typed in the search box.
     */
    setSearch(search: Partial<Request>, doHistory?: boolean, fromInput?: boolean): void;
    /**
     * Toggles a facet value for the next search request. If the given facet value had previously been selected,
     * it will be unselected. If the negation state of a selected facet value is changed, the selection will have
     * its negation state changed.
     * @param facet The facet for which the value is being selected.
     * @param facetValue The facet value being selected.
     * @param negate Whether or not this selection is an exclusion.
     * @param symbolForNegate The exclusion prefix. Default: the configuration's `negativeFacetValuePrefix`.
     */
    toggleFacetValue(facet: Facet | string, facetValue: Value | string, negate?: boolean, symbolForNegate?: string): void;
    /** Replaces the selected values of a facet. */
    setFacetValues(facet: Facet | string, facetValues: Value[] | string[]): void;
    /**
     * Entirely clears all the values of the given facet from the current selection.
     * @param facet The facet to clear.
     */
    clearFacet(facet: Facet | string): void;
    /**
     * Clears a given facet value of the given facet from the current selection.
     * @param facet The facet to clear.
     * @param facetValue The facet value to clear.
     */
    clearFacetValue(facet: Facet | string, facetValue?: Value | string): void;
    /** Clears all selected facets from the current selection. */
    clearAllFacets(): void;
    /** Replaces the whole store (used to keep widgets that share a `dataLayer` in step). */
    setStore(store: SearchStore): void;
    /** The visitor, visit and language data sent with searches. */
    getClientData(): ClientData;
}
export declare function useHawkState(initialSearch?: Partial<Request>): [SearchStore, SearchActor];
export {};
