import { FacetComponent } from './FacetComponent';
import { SuggestionStrategyMatch } from '../models/Autocomplete/Suggestion';
import { RequestType } from '../models/Search/Request';
/** The event names `trackConfig` accepts. */
export type TrackEventName = 'Click' | 'Search' | 'PageLoad' | 'Sale' | 'Add2Cart' | 'Add2CartMultiple' | 'Rate' | 'RecommendationClick' | 'BannerClick' | 'BannerImpression' | 'AutocompleteClick' | 'AutoCompleteItemClick' | 'AutoCompleteCategoryClick';
/** Index fields the default result card shows. Each entry is a field name, or a list tried in order. */
export interface ResultFields {
    /** Default: `['title', 'name', 'itemname']`. */
    title?: string | string[];
    /** The item's page. Default: `['url', 'link']`. */
    url?: string | string[];
    /** Default: `['image', 'imageurl', 'thumbnail']`. */
    image?: string | string[];
    /** A line under the title. Default: none. */
    description?: string | string[];
    /**
     * The item's unique ID (the engine's primary key). Autocomplete answers don't include `DocId`, so the Instant
     * Engage trending-item click event reads the ID from this field. Default: `['id', 'key']`.
     */
    id?: string | string[];
}
export interface HawksearchConfig {
    /** The engine's Client GUID (Workbench › Account Info › Tracking Key). Public: fine in browser code. */
    clientGuid: string;
    /**
     * The Search API address, e.g. `https://<engine>.searchapi-na.hawksearch.com`, or your own proxy in front of it.
     * Required.
     */
    apiUrl: string;
    /** Path of the search call on `apiUrl`. Default: `/api/v2/search`. */
    searchUrl?: string;
    /** Path of the suggestions call on `apiUrl`. Default: `/api/autocomplete`. */
    autocompleteUrl?: string;
    /** Put in front of facet swatch and range image addresses. Default: `https://dashboard-na.hawksearch.com`. */
    dashboardUrl?: string;
    /** Searches and suggestions use this index. */
    indexName?: string;
    /** When true, no search runs until there's an index name (here or `?indexName=` in the address). */
    indexNameRequired?: boolean;
    /** Language for multi-language engines. `?language=` in the address wins. */
    language?: string;
    /**
     * The search page's address. `GlobalSearchBox` sends visitors to `<searchPageUrl>?keyword=…`. Default: `/search`.
     */
    searchPageUrl?: string;
    /**
     * The search page's path. Addresses under it are landing pages: with `/search`, `/search/lighting/` shows the
     * landing page whose custom URL is `/lighting/`. On any other page, `Hawksearch` runs no search unless it's
     * given `initialSearch`. Default: the path of `searchPageUrl`.
     */
    siteDirectory?: string;
    /**
     * A keyword typed in the search box starts a fresh search (facets, tab, sort and page are cleared).
     * Set to false to keep them. Default: true.
     */
    removeSearchParams?: boolean;
    /**
     * The kind of search for keyword searches that don't name one, for example `'UnifiedSearch'` to use Unified Search
     * everywhere. The engine must have it turned on. Default: `'DefaultSearch'` (keyword search).
     */
    requestType?: RequestType;
    /** Milliseconds between the last key press and the suggestions call. Default: 200. */
    autocompleteDebounce?: number;
    /** Show suggestions (popular searches, trending items) when the empty search box gets focus. Default: false. */
    showSuggestionsOnFocus?: boolean;
    /** In the suggestion list, hovering over a popular search or category loads its product matches. */
    isSuggestionChangeEnabled?: boolean;
    /** Replace what happens when a suggestion of one kind is picked. */
    autocompleteStrategies?: SuggestionStrategyMatch[];
    /** Replace the component for a facet type. */
    facetOverrides?: FacetComponent[];
    /** The prefix the engine uses for excluded facet values. Default: `-`. */
    negativeFacetValuePrefix?: string;
    /** `{ alwaysOn: true }` selects the first tab when none is selected. */
    tabConfig?: {
        alwaysOn?: boolean;
    };
    /** A name shared by several `Hawksearch` widgets on one page (same `indexName`) so they show the same search. */
    dataLayer?: string;
    /** Follow keyword redirects set up in the Workbench. Default: true. */
    followRedirects?: boolean;
    /** Fields of the default result card. */
    resultFields?: ResultFields;
    /** Put in front of relative item and image addresses, e.g. `https://shop.example.com`. */
    websiteUrl?: string;
    /** On landing pages, set the page title and meta description from the Workbench. Default: true. */
    updatePageMeta?: boolean;
    /** The full Tracking API address: `https://<engine>.tracking-na.hawksearch.com/api/trackevent`. */
    trackEventUrl?: string;
    /** Send tracking events. Default: true when `trackEventUrl` is set. */
    enableTrackEvent?: boolean;
    /** Send the page-load event when a search page loads. Default: true. */
    trackPageLoad?: boolean;
    /** Only send these events. Default: all. */
    trackConfig?: TrackEventName[];
}
