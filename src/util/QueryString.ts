import { FacetSelections, Request } from '../models/Search/Request';
import { recallImage, rememberImage, toRequestType } from './SmartSearch';

/** Represents parts of the browser query string that are fixed and are always single strings. */

enum DefaultParams {
	keyword = 'keyword',
	sort = 'sort',
	pg = 'pg',
	lp = 'lp',
	PageId = 'PageId',
	lpurl = 'lpurl',
	mpp = 'mpp',
	searchWithin = 'searchWithin',
	is100Coverage = 'is100Coverage',
	indexName = 'indexName',
	ignoreSpellcheck = 'ignoreSpellcheck',
	language = 'language',
	requestType = 'requestType',
	image = 'image',
}

type DefaultParsed = {
	[key in DefaultParams]?: string;
};

/**
 * Represents the parts of the browser query string that are dynamic (the selected facets). Facets
 * can have multiple values, so the value of these is always an array of strings.
 */

interface Parsed {
	default: DefaultParsed;
	facet: FacetSelections;
}

const rangeFacets: string[] = [];

export function addToRangeFacets(facetName: string) {
	if (!rangeFacets.includes(facetName)) {
		rangeFacets.push(facetName);
	}
}

/**
 * Parses the input query string and returns an object that can be used to build a search request.
 * The object returned will usually have the keys: `keyword`, `sort`, `pg`,`lp`,`lpurl`, `mpp`, and then more keys
 * for every selected facet.
 * @param search The input query string.
 */
function parseQueryStringToObject(search: string) {
	const params = new URLSearchParams(urlStringToParamEntries(search));

	const defaul: DefaultParsed = {};
	const facet: FacetSelections = {};

	params.forEach((value, key) => {
		if (DefaultParams[key]) {
			// `keyword` is special and should never be turned into an array
			if (key === 'keyword') {
				defaul[key] = value;
			} else {
				defaul[key] = encodeURIComponent(value);
			}
		} else {
			// everything else should be turned into an array

			if (!value) {
				// no useful value for this query param, so skip it
				return;
			}

			// NOTE: Don't pass these values as facet selection
			if (['prv', 'hawkaid', 'token', 'refreshToken'].indexOf(key) !== -1) {
				return;
			}

			// multiple selections are split by commas, so split into an array
			const multipleValues = value.split(',');

			if (DefaultParams[key.split('-')[0]]) {
				facet[key.split('-')[0]] = multipleValues.map((i) => decodeURIComponent(i).replace('::', ','));
			} else {
				facet[key] = multipleValues.map((i) => decodeURIComponent(i).replace('::', ','));
			}
		}
	});

	return {
		defaul,
		facet,
	};
}

/**
 * The landing page custom URL in a path, or undefined. With siteDirectory '/search':
 * '/search/lighting/' → '/lighting/', '/search' → undefined, '/about-us' → undefined (not under the search page).
 * The trailing slash is kept: it must match the custom URL set up in the Workbench.
 * @param pathname The page's path (location.pathname).
 * @param siteDirectory The search page's path ('' when the search page is the site's root).
 */
export function landingPageUrl(pathname: string, siteDirectory: string): string | undefined {
	const dir = (siteDirectory || '').replace(/\/+$/, '');
	if (dir && pathname !== dir && !pathname.startsWith(dir + '/')) {
		return undefined;
	}
	const rest = pathname.slice(dir.length);
	return rest && rest !== '/' ? rest : undefined;
}

/**
 * The same landing page address with the trailing slash added or removed ("/lighting" ↔ "/lighting/"). Workbench
 * custom URLs usually end in "/", but some sites drop it (Next.js does by default) and some engines' pages have none.
 */
export function otherLandingPageUrl(customUrl: string): string {
	return customUrl.endsWith('/') ? customUrl.replace(/\/+$/, '') : customUrl + '/';
}

/**
 * True when HawkSearch didn't recognise the landing page: it answers an unknown custom URL with success, no results
 * and no page name or heading.
 */
export function isUnknownLandingPage(response: {
	Name?: string;
	PageHeading?: string;
	Pagination?: { NofResults?: number };
}): boolean {
	return !response.Name && !response.PageHeading && !(response.Pagination && response.Pagination.NofResults);
}

/**
 * Turns the page's address into a search request: the query string (keyword, facets, page…) plus the landing
 * page's custom URL when the path is under the search page.
 * @param location The page's location.
 * @param siteDirectory The search page's path.
 */
export function parseLocation(
	location: Pick<Location, 'pathname' | 'search'>,
	siteDirectory: string
): Partial<Request> {
	const searchRequest = parseSearchQueryString(location.search);
	const customUrl = landingPageUrl(location.pathname, siteDirectory);
	if (customUrl) {
		searchRequest.CustomUrl = customUrl;
	}
	return searchRequest;
}

/**
 * Parses the input query string into a `HawkClient` client search request object.
 * @param search The input query string.
 */
export function parseSearchQueryString(search: string): Partial<Request> {
	const { defaul, facet } = parseQueryStringToObject(search);

	// extract out components, including facet selections
	const { keyword, sort, pg, mpp, lp, PageId, lpurl, searchWithin, indexName, ignoreSpellcheck, requestType, image } =
		defaul;

	// ignore landing pages if keyword is passed
	const pageId = lp || PageId;

	// Smart Search: the image itself isn't in the address, only its id (see rememberImage)
	let RequestType = toRequestType(requestType);
	const ImageData = RequestType === 'ImageSearch' ? recallImage(image) : undefined;
	if (RequestType === 'ImageSearch' && !ImageData && !keyword) {
		// the image is gone (another tab, or the tab was closed): show the normal results instead
		RequestType = undefined;
	}

	return {
		Keyword: lpurl || pageId ? '' : keyword,
		SortBy: sort,
		PageNo: pg ? Number(pg) : undefined,
		MaxPerPage: mpp ? Number(mpp) : undefined,
		PageId: pageId ? Number(pageId) : undefined,
		CustomUrl: lpurl,
		SearchWithin: searchWithin,
		FacetSelections: facet,
		IndexName: indexName,
		IgnoreSpellcheck: ignoreSpellcheck ? ignoreSpellcheck === 'true' : undefined,
		RequestType,
		ImageData,
	};
}

/**
 * Converts a search query object (such as one returned from `parseSearchQueryString`) and converts
 * it into a browser query string
 * @param queryObj The query object to convert to a query string.
 */
function convertObjectToQueryString(queryObj: Parsed) {
	const queryStringValues: string[] = [];

	for (const key in queryObj.default) {
		if (queryObj.default.hasOwnProperty(key)) {
			const value = queryObj.default[key];

			if (value === undefined || value === null) {
				// if any of the special keys just aren't defined or are null, don't include them in
				// the query string
				continue;
			}

			if (typeof key !== 'string') {
				throw new Error(`${key} must be a string`);
			}

			// certain strings are special and are never arrays
			if (key === 'keyword') {
				// the keyword may arrive encoded (from the search box) or not (from a suggestion): encode it once
				queryStringValues.push(key + '=' + encodeURIComponent(decodeOnce(value)));
			} else {
				queryStringValues.push(key + '=' + encodeURIComponent(value));
			}
		}
	}

	for (const key in queryObj.facet) {
		if (queryObj.facet.hasOwnProperty(key)) {
			const values = queryObj.facet[key];
			if (values) {
				// handle comma escaping - if any of the values contains a comma, they need to be escaped first
				const escapedValues: string[] = [];

				for (let unescapedValue of values) {
					if (rangeFacets.includes(key)) {
						unescapedValue = unescapedValue.replace(',', '::');
					}

					escapedValues.push(encodeURIComponent(unescapedValue));
				}
				if (DefaultParams[key]) {
					queryStringValues.push(key + '-facet' + '=' + escapedValues.join(','));
				} else {
					queryStringValues.push(key + '=' + escapedValues.join(','));
				}
			}
		}
	}

	return '?' + queryStringValues.join('&');
}

/**
 * Converts a partial search request object into a browser query string.
 * @param searchRequest The search request object to convert.
 */
export function getSearchQueryString(searchRequest: Partial<Request>) {
	const searchQuery = {
		default: {
			keyword: searchRequest.Keyword,
			sort: searchRequest.SortBy,
			pg: searchRequest.PageNo ? String(searchRequest.PageNo) : undefined,
			mpp: searchRequest.MaxPerPage ? String(searchRequest.MaxPerPage) : undefined,
			searchWithin: searchRequest.SearchWithin,
			indexName: searchRequest.IndexName,
			language: searchRequest.Language,
			ignoreSpellcheck:
				!searchRequest.IgnoreSpellcheck || !searchRequest.IgnoreSpellcheck
					? undefined
					: String(searchRequest.IgnoreSpellcheck),
			requestType: searchRequest.RequestType,
			image:
				searchRequest.RequestType === 'ImageSearch' && searchRequest.ImageData
					? rememberImage(searchRequest.ImageData)
					: undefined,
		},
		facet: {
			...searchRequest.FacetSelections,
		},
	} as Parsed;

	return convertObjectToQueryString(searchQuery);
}

/** Decodes a value once if it is URI-encoded; leaves it as is otherwise (e.g. "50%"). */
function decodeOnce(value: string): string {
	try {
		return decodeURIComponent(value);
	} catch {
		return value;
	}
}

function urlStringToParamEntries(searchQuery: string) {
	if (searchQuery && typeof searchQuery === 'string' && searchQuery.length) {
		if (searchQuery[0] === '?') {
			searchQuery = searchQuery.slice(1);
		}

		return searchQuery.split('&').map((i) => {
			const entries = i.split('=');

			if (entries.length === 2) {
				return entries;
			} else if (entries.length > 2) {
				return [entries[0], entries.slice(1).join('=')];
			} else {
				return [entries.join(''), ''];
			}
		});
	} else {
		return searchQuery;
	}
}
