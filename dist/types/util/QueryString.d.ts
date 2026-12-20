import { Request } from '../models/Search/Request';
export declare function addToRangeFacets(facetName: string): void;
/**
 * The landing page custom URL in a path, or undefined. With siteDirectory '/search':
 * '/search/lighting/' → '/lighting/', '/search' → undefined, '/about-us' → undefined (not under the search page).
 * The trailing slash is kept: it must match the custom URL set up in the Workbench.
 * @param pathname The page's path (location.pathname).
 * @param siteDirectory The search page's path ('' when the search page is the site's root).
 */
export declare function landingPageUrl(pathname: string, siteDirectory: string): string | undefined;
/**
 * The same landing page address with the trailing slash added or removed ("/lighting" ↔ "/lighting/"). Workbench
 * custom URLs usually end in "/", but some sites drop it (Next.js does by default) and some engines' pages have none.
 */
export declare function otherLandingPageUrl(customUrl: string): string;
/**
 * True when HawkSearch didn't recognise the landing page: it answers an unknown custom URL with success, no results
 * and no page name or heading.
 */
export declare function isUnknownLandingPage(response: {
    Name?: string;
    PageHeading?: string;
    Pagination?: {
        NofResults?: number;
    };
}): boolean;
/**
 * Turns the page's address into a search request: the query string (keyword, facets, page…) plus the landing
 * page's custom URL when the path is under the search page.
 * @param location The page's location.
 * @param siteDirectory The search page's path.
 */
export declare function parseLocation(location: Pick<Location, 'pathname' | 'search'>, siteDirectory: string): Partial<Request>;
/**
 * Parses the input query string into a `HawkClient` client search request object.
 * @param search The input query string.
 */
export declare function parseSearchQueryString(search: string): Partial<Request>;
/**
 * Converts a partial search request object into a browser query string.
 * @param searchRequest The search request object to convert.
 */
export declare function getSearchQueryString(searchRequest: Partial<Request>): string;
