//
// @hawksearch/react: the package's entry point. Import the stylesheet once: import '@hawksearch/react/style.css';
//

import './styles/app.scss';

export { default as tConfig } from './util/i18n';

// configuration
export type { HawksearchConfig, ResultFields, TrackEventName } from './types/HawksearchConfig';

// context providers
export { default as Hawksearch } from './components/Hawksearch';
export type { HawksearchProps } from './components/Hawksearch';
export { default as ConfigProvider } from './components/ConfigProvider';
export { default as StoreProvider } from './components/StoreProvider';

// search boxes
export { default as GlobalSearchBox } from './components/ui/SearchBox/GlobalSearchBox';
export { default as SearchBox } from './components/ui/SearchBox/SearchBox';

// facets
export { default as FacetRail } from './components/ui/Facets/FacetRail';
export { default as StickyComponent } from './components/ui/Facets/StickyComponent';
export { default as FacetList } from './components/ui/Facets/FacetList';
export { default as Facet } from './components/ui/Facets/Facet';
export type { FacetProps, FacetState, FacetActor, FacetRenderer } from './components/ui/Facets/Facet';
export { default as Selections } from './components/ui/Facets/Selections';
export { default as SearchResultsLabel } from './components/ui/Facets/SearchResultsLabel';
export { default as RangeSlider } from './components/ui/Facets/RangeSlider';
export * from './components/ui/Facets/FacetTypes';
export { FacetType } from './models/Facets/FacetType';
export { FacetSelectionState } from './store/Store';

// results (tools)
export { default as Sorting } from './components/ui/Results/Tools/Sorting';
export { default as Pagination } from './components/ui/Results/Tools/Pagination';

// results
export { default as Results } from './components/ui/Results/Results';
export type { ResultsProps } from './components/ui/Results/Results';
export { default as ResultListing } from './components/ui/Results/ResultListing';
export { default as ResultItem } from './components/ui/Results/ResultItem';
export type { ResultItemProps } from './components/ui/Results/ResultItem';
export { default as ResultImage } from './components/ui/Results/ResultImage';
export type { ResultImageProps } from './components/ui/Results/ResultImage';
export { default as Tabs } from './components/ui/Results/Tabs';
export { default as MerchandisingBanner } from './components/ui/Results/MerchandisingBanner';
export { default as ToolRow } from './components/ui/Results/ToolRow';
export { ContentType } from './models/Search/ContentType';
export { RuleType, RuleOperatorType } from './models/Search/Rule';
export * from './models/Autocomplete/Suggestion';
export { default as PlaceholderItem } from './components/ui/Results/PlaceholderItem';
export { default as Spinner } from './components/ui/Spinner';
export { default as AdjustedKeyword } from './components/ui/AdjustedKeyword';
export { default as AutoCorrectSuggestion } from './components/ui/AutoCorrect/AutoCorrectSuggestion';
export { default as RelatedSearch } from './components/ui/RelatedSearch';
export { default as LanguageSelector } from './components/ui/LanguageSelector';

// Smart Search
export { imageToDataUrl } from './util/SmartSearch';
export type { ImageOptions } from './util/SmartSearch';
export type { RequestType } from './models/Search/Request';

// landing pages
export { default as CustomPageHtml } from './components/ui/CustomPage/CustomPageHtml';

// autocomplete
export { default as CustomSuggestionList } from './components/ui/AutoComplete/CustomSuggestionList';

// hooks
export { useHawksearch } from './components/StoreProvider';
export { useHawkConfig } from './components/ConfigProvider';
export { useFacet } from './components/ui/Facets/Facet';
export { useResultClick, trackResultClick } from './util/ResultClick';

// address bar and redirects
export { default as QueryStringListener } from './components/QueryStringListener';
export { default as RedirectURLListener } from './components/RedirectURLListener';
export * from './util/QueryString';

// result fields
export { resultField, firstValue, absoluteUrl, decodeEntities } from './util/ResultFields';

// tracking
export { default as TrackingEvent } from './components/TrackingEvent';

// helpers
export { getCookie, setCookie, createGuid, getVisitExpiry, getVisitorExpiry } from './helpers/utils';
export { withDefaults, isSearchPagePath } from './util/Config';
export { formatDate, formatDateTime, toDateTimeLocal } from './util/Dates';

// models (types for your own components)
export type { SearchStore } from './store/Store';
export type { SearchActor } from './store/HawkState';
export type {
	Request,
	Response,
	Result,
	Pagination as PaginationModel,
	Sorting as SortingModel,
} from './models/Search';
export type { Facet as FacetModel, Value as FacetValue, Range as FacetRange } from './models/Facets';
