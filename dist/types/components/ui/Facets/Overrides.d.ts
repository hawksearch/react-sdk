import { FacetComponent } from '../../../types/FacetComponent';
import { SuggestionStrategyMatch } from '../../../models/Autocomplete/Suggestion';
/**
 * Builds a list of all supported facet components by also taking into consideration overridden components.
 */
export declare function getFacetComponents(overridedComponents: FacetComponent[]): FacetComponent[];
/**
 * Builds a list of all supported autocomplete suggestion strategiesby also taking into consideration overridden strategies.
 */
export declare function getAutocompleteStrategies(overridedStrategies: SuggestionStrategyMatch[]): SuggestionStrategyMatch[];
