import React from 'react';
import { Facet as FacetModel, Value } from '../../../models/Facets';
export interface FacetProps {
    facet: FacetModel;
    children: React.ReactNode;
}
interface FacetContextValue {
    /** The facet model returned from the server for this facet. */
    facet: FacetModel;
    /** Returns the state of the parent facet container. */
    state: FacetState;
    /** An actor interface to perform actions for this facet. */
    actor: FacetActor;
    renderer: FacetRenderer;
}
export interface FacetState {
    /**
     * An array of facet values for this facet. If this facet has a quick lookup search bar, this list
     * will be filtered by this quick lookup.
     */
    facetValues: Value[];
    /**
     * If the facet is configured for filtering, this is the user's entered filter value. Updated on
     * immediately when the user types.
     */
    filter: string;
    /** Whether or not this facet has its values truncated. */
    isTruncated: boolean;
    /** Whether or not this facet is collapsed. */
    isCollapsed: boolean;
    /** If filter is enabled, contains the number of facets that are truncated. */
    remainingFacets: number;
    decimalPrecision: number;
}
export interface FacetActor {
    /** Select the given facet value. */
    selectFacet(facetValue: Value | string): void;
    /** Selects and negates the given facet value. */
    negateFacet(facetValue: Value | string): void;
    /** Sets the selected facet values by replacing existing selections for this facet.  */
    setFacets(facetValues: Value[] | string[]): void;
    /** Sets the filter for this facet container. */
    setFilter(filter: string): void;
    /** Sets whether or not this facet is currently being truncated. */
    setTruncated(truncated: boolean): void;
    /** Sets whether or not this facet is currently collapsed. */
    setCollapsed(collapsed: boolean): void;
}
export interface FacetRenderer {
    /**
     * Conditionally renders the default truncation UI (the "Show More"/"Show Less" buttons). Nothing will render
     * if the facet is configured to not be truncated.
     */
    renderTruncation(): React.ReactNode;
}
declare function Facet({ facet, children }: FacetProps): React.JSX.Element;
export declare function useFacet(): FacetContextValue;
export default Facet;
