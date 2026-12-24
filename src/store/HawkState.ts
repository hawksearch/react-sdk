import { Facet, Value } from '../models/Facets';
import { FacetSelectionState, SearchStore } from './Store';
import { FacetSelections, Request, Response } from '../models/Search';
import TrackingEvent, { SearchType } from '../components/TrackingEvent';
import { createGuid, getCookie, getVisitExpiry, getVisitorExpiry, setCookie, setRecentSearch } from '../helpers/utils';
import { ClientSelectionValue } from './ClientSelections';
import { FacetType } from '../models/Facets/FacetType';
import HawkClient, { isAbortError } from '../net/HawkClient';
import { isUnknownLandingPage, otherLandingPageUrl, parseLocation } from '../util/QueryString';
import { useEffect } from 'react';
import { useHawkConfig } from '../components/ConfigProvider';
import { useMergableState } from '../util/MergableState';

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
	toggleFacetValue(
		facet: Facet | string,
		facetValue: Value | string,
		negate?: boolean,
		symbolForNegate?: string
	): void;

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

/** Decodes a value that may or may not be URI-encoded, without throwing on a lone % ("50%"). */
function safeDecode(value: string): string {
	try {
		return decodeURIComponent(value);
	} catch {
		return value;
	}
}

/** Sets document.title and the meta description from a landing page's settings in the Workbench. */
function applyPageMeta(results: Response) {
	const title = results.HeaderTitle || results.PageHeading || results.Name;
	if (title) {
		document.title = title;
	}
	if (results.MetaDescription) {
		let meta = document.querySelector('meta[name="description"]');
		if (!meta) {
			meta = document.createElement('meta');
			meta.setAttribute('name', 'description');
			document.head.appendChild(meta);
		}
		meta.setAttribute('content', results.MetaDescription);
	}
}

export function useHawkState(initialSearch?: Partial<Request>): [SearchStore, SearchActor] {
	const { config } = useHawkConfig();

	const client = new HawkClient(config);

	const [store, setStore] = useMergableState(
		new SearchStore({
			pendingSearch: initialSearch || {},
			isLoading: Boolean(initialSearch && Object.keys(initialSearch).length),
			negativeFacetValuePrefix: config.negativeFacetValuePrefix || '-',
			language: getInitialLanguage(),
		}),
		SearchStore
	);

	useEffect(() => {
		// when the pending search changes, trigger a search
		const controller = new AbortController();

		if (Object.keys(store.pendingSearch).length) {
			search(controller.signal);
		}

		return () => {
			controller.abort();
		};
	}, [store.pendingSearch]);

	/**
	 * Performs a search with the currently configured pending search request.
	 * @param signal Cancels the request (a newer search replaces this one).
	 */
	async function search(signal?: AbortSignal): Promise<void> {
		setStore({ isLoading: true });

		let searchResults: Response | null = null;
		const parsedLocation = parseLocation(location, config.siteDirectory || '');
		const searchParams: Partial<Request> = {
			...store.pendingSearch,
			ClientGuid: config.clientGuid,
			ClientData: getClientData(),
			Keyword: store.pendingSearch.Keyword
				? safeDecode(store.pendingSearch.Keyword)
				: store.pendingSearch.Keyword,
			SearchWithin: store.pendingSearch.SearchWithin
				? safeDecode(safeDecode(store.pendingSearch.SearchWithin))
				: store.pendingSearch.SearchWithin,
			RequestType: store.pendingSearch.RequestType || config.requestType,
		};

		if (searchParams.RequestType !== 'ImageSearch') {
			// an image only belongs to an image search
			delete searchParams.ImageData;
		}
		if (!searchParams.RequestType || searchParams.RequestType === 'DefaultSearch') {
			delete searchParams.RequestType;
		}

		if (parsedLocation.CustomUrl) {
			searchParams.CustomUrl = parsedLocation.CustomUrl;
		}

		// The index name in the configuration takes priority over the one supplied from the URL
		if (config.indexName) {
			searchParams.IndexName = config.indexName;
		}

		// If the index name is required and no value is provided from the config or the URL, the request is canceled
		if (config.indexNameRequired && !searchParams.IndexName) {
			setStore({ isLoading: false });
			return;
		}

		try {
			searchResults = await client.search(searchParams as Request, signal);
		} catch (error) {
			if (isAbortError(error)) {
				// cancelled because a newer search replaced this one
				return;
			}

			console.error('Search request error:', error);
			setStore({ requestError: true, isLoading: false });
			return;
		}

		if (!searchResults) {
			setStore({ isLoading: false });
			return;
		}

		if (!searchResults.Success) {
			console.error('Search result error:', searchResults);
			setStore({ requestError: true, isLoading: false });
			return;
		}

		// An unknown landing page address: try it once with the trailing slash added or removed
		if (searchParams.CustomUrl && isUnknownLandingPage(searchResults)) {
			try {
				const retry = await client.search(
					{ ...searchParams, CustomUrl: otherLandingPageUrl(searchParams.CustomUrl) } as Request,
					signal
				);
				if (retry && retry.Success && !isUnknownLandingPage(retry)) {
					searchResults = retry;
				}
			} catch (error) {
				if (isAbortError(error)) {
					return;
				}
			}
		}

		// A keyword redirect set up in the Workbench (Merchandising › Redirects)
		const redirect = searchResults.Redirect && searchResults.Redirect.Location;
		if (redirect && config.followRedirects !== false) {
			window.location.assign(redirect);
			return;
		}

		const selectedFacets = searchParams.FacetSelections ? Object.keys(searchParams.FacetSelections) : [];

		TrackingEvent.setLanguage(store.language);

		const isRefinement = Boolean(
			searchParams.SortBy ||
			searchParams.PageNo ||
			searchParams.MaxPerPage ||
			selectedFacets.length ||
			searchParams.SearchWithin
		);
		TrackingEvent.track('searchtracking', {
			trackingId: searchResults.TrackingId,
			typeId: isRefinement ? SearchType.Refinement : SearchType.Initial,
			keyword: searchParams.Keyword,
		});

		const response = new Response(searchResults);
		setStore({
			searchResults: response,
			requestError: false,
			isLoading: false,
		});

		if (config.updatePageMeta !== false && searchParams.CustomUrl) {
			applyPageMeta(response);
		}
	}

	/**
	 * Configures the next search request that will be executed. This will also execute a search in response to
	 * the next search request changing.
	 * @param search The partial search request object. This will be merged with previous calls to `setSearch`.
	 * @param doHistory Whether or not this search request will push a history entry into the browser. If
	 * 					not specified, the default is `true`.
	 */
	function setSearch(pendingSearch: Partial<Request>, doHistory?: boolean, fromInput?: boolean): void {
		if (doHistory === undefined) {
			doHistory = true;
		}

		// Check if any additional parameters, besides the keyword, are required.
		// If the configuration is set and the search is triggered from user input
		// only the entered term is used for the request.
		const removeSearchParams = config.removeSearchParams && fromInput;

		setStore((prevState) => {
			/** 
				const tab = prevState.searchResults?.Facets.find(f => f.FieldType === 'tab');
				const facetValue = (tab || {}).Values ? tab?.Values.find(v => v.Selected) : undefined;

				if (
					!removeSearchParams &&
					tab?.Field &&
					!(pendingSearch.FacetSelections || {})[tab.Field] &&
					facetValue?.Value
				) {
					pendingSearch = {
						...pendingSearch,
						FacetSelections: {
							...pendingSearch.FacetSelections,
							[tab.Field]: [facetValue.Value],
						},
					};
				}
			*/
			const newState = {
				pendingSearch: removeSearchParams ? pendingSearch : { ...prevState.pendingSearch, ...pendingSearch },
				doHistory,
			};

			// a keyword search needs no request type (nor one in the address), unless the site made another the default
			if (newState.pendingSearch.RequestType === 'DefaultSearch' && !config.requestType) {
				newState.pendingSearch = { ...newState.pendingSearch, RequestType: undefined };
			}

			if (newState.pendingSearch.Keyword === '') {
				newState.pendingSearch.Keyword = undefined;
			} else if (pendingSearch.Keyword !== undefined) {
				setRecentSearch(config.siteDirectory, pendingSearch.Keyword);
			}

			return newState;
		});
	}

	/**
	 * Sets the facet selections and search within configuration for the next search request. This will also
	 * clear the page number of the next request to display the first page of results.
	 * @param selections The facet selections to set.
	 * @param searchWithin The search within value to set.
	 */
	function setSearchSelections(selections?: FacetSelections, searchWithin?: string) {
		setSearch({
			FacetSelections: selections,
			SearchWithin: searchWithin,

			// when we change facet selections, also clear the current page so that we navigate
			// back to the first page of results
			PageNo: undefined,
		});
	}

	// NOTE: It will return the difference from 1st array
	// i.e ['a', 'b', 'c'] - ['c', 'd', 'f'] => ['a', 'b']
	function differenceOfArrays(array1: string[], array2: string[]) {
		return array1.filter((i) => {
			return array2.indexOf(i) < 0;
		});
	}

	/**
	 * Toggles a facet value for the next search request that will be executed. Internally, this will call
	 * `setSearch` to configure the next search with this selected facet.
	 * @param facet The facet for which the value is being selected.
	 * @param facetValue The facet value being selected.
	 * @param negate  Whether or not this selection is considered a negation.
	 */
	function toggleFacetValue(
		facet: Facet | string,
		facetValue: Value | string,
		negate?: boolean,
		symbolForNegate?: string
	): void {
		if (negate === undefined) {
			negate = false;
		}
		if (symbolForNegate === undefined) {
			symbolForNegate = store.negativeFacetValuePrefix;
		}

		const facetName: string = typeof facet === 'string' ? facet : facet.Name;
		const facetField = typeof facet === 'string' ? facet : facet.selectionField;

		const valueValue = typeof facetValue === 'string' ? facetValue : facetValue.Value;
		const valueLabel = typeof facetValue === 'string' ? facetValue : facetValue.Label;

		if (!valueValue) {
			console.error(`Facet ${facetName} (${facetField}) has no facet value for ${valueLabel}`);
			return;
		}

		let facetSelections = store.pendingSearch.FacetSelections;

		// handle `searchWithin` facet, which isn't a facet selection but is instead a field on the
		// search request.
		if (facetField === 'searchWithin') {
			// set the search within to the facet value provided
			setSearchSelections(facetSelections, /* searchWithin */ valueValue);

			return;
		}

		if (!facetSelections) {
			facetSelections = {};
		}

		if (!facetSelections[facetField]) {
			facetSelections[facetField] = [];
		}

		const { state: selState, selectionIndex } = store.isFacetSelected(facet, facetValue, symbolForNegate);
		const valuesToRemoved = [] as string[];
		const items = (store.facetSelections[facetField] || {}).items || [];

		items.forEach((item: ClientSelectionValue) => {
			if (((item || {}).path || '').indexOf(valueValue) !== -1) {
				valuesToRemoved.push(item.value);
			}
		});
		const difference = differenceOfArrays(facetSelections[facetField] || [], valuesToRemoved || []);
		const selectionValue = negate ? `${symbolForNegate}${valueValue}` : valueValue;
		if (selState === FacetSelectionState.Selected || selState === FacetSelectionState.Negated) {
			// we're selecting this facet, and it's already selected

			// first, remove it from our selections
			facetSelections[facetField]!.splice(selectionIndex!, 1);

			if (
				(selState === FacetSelectionState.Selected && negate) ||
				(selState === FacetSelectionState.Negated && !negate)
			) {
				// if we're toggling from negation to non-negation or vice versa, then push the new selection
				facetSelections[facetField]!.push(selectionValue);
			} else {
				if ((facet as Facet).FacetType === FacetType.NestedCheckbox) {
					facetSelections[facetField] = difference;
				}
				// if we're not toggling the negation, nothing to do because we already removed the selection above
			}
		} else {
			if ((facet as Facet).FacetType === FacetType.NestedCheckbox) {
				if (!Object(facetValue)?.Children?.length && !negate) {
					handleSelectionOfNestedFacet(facet, facetValue, facetSelections);
				}
				if (negate && symbolForNegate) {
					removeExcludedSelectionInHierarchy(facet, facetValue, facetSelections, symbolForNegate);
				}
				facetSelections[facetField]!.push(selectionValue);
			} else {
				facetSelections[facetField]!.push(selectionValue);
			}
		}

		if (facetSelections[facetField]!.length === 0) {
			// clean up any facets that no longer have any selected facet values
			delete facetSelections[facetField];
		}

		setSearchSelections(facetSelections, store.pendingSearch.SearchWithin);
	}

	function removeExcludedSelectionInHierarchy(
		facet: Facet | string,
		facetValue: Value | string,
		facetSelections: FacetSelections | [],
		symbolForNegate: string
	) {
		const facetPath = Object(facetValue).Path;
		const selectedFacetValues = Object(facet).Values;
		if (facet) {
			const facetField = typeof facet === 'string' ? facet : facet.selectionField;
			function children(selectedFacetValues) {
				selectedFacetValues.forEach((values) => {
					if (values.Children.length > 0) {
						const findSelectedValues = values.Children.filter((findChild) =>
							facetSelections[facetField].includes(`${symbolForNegate}${findChild.Value}`)
						);
						if (findSelectedValues.length) {
							findSelectedValues.forEach((findSelectedValue) => {
								if (
									facetPath.indexOf(findSelectedValue.Path) === 0 ||
									findSelectedValue.Path.indexOf(facetPath) === 0
								) {
									const findIndex = facetSelections[facetField].indexOf(
										`${symbolForNegate}${findSelectedValue.Value}`
									);
									facetSelections[facetField]?.splice(findIndex, 1);
								}
							});
						}
						if (facetSelections[facetField].length && values.Children) {
							children(values.Children);
						}
					}
				});
			}
			children(selectedFacetValues);
		}
	}

	function handleSelectionOfNestedFacet(
		facet: Facet | string,
		facetValue: Value | string,
		facetSelections: FacetSelections | []
	) {
		const values: Value[] = Object(facet).Values;

		if (facet) {
			function children(selectedFacetValues: Value[]) {
				selectedFacetValues.forEach((value) => {
					if (value.Children.length > 0) {
						const findSelectedValue = value.Children.find(
							(findChild) => findChild.Value === Object(facetValue).Value
						);
						if (findSelectedValue === undefined) {
							children(value.Children);
						} else {
							const facetField = typeof facet === 'string' ? facet : facet.selectionField;
							facetSelections[facetField].forEach((element) => {
								const findIndex = facetSelections[facetField].indexOf(element);
								const parentInChildren = value.Children.find(
									(findChild) => findChild.Value === element
								);
								if (parentInChildren === undefined) {
									facetSelections[facetField]?.splice(findIndex);
								}
							});

							return;
						}
					}
				});
			}

			children(values);
		}
	}

	function setFacetValues(facet: Facet | string, facetValues: Value[] | string[]): void {
		const facetName = typeof facet === 'string' ? facet : facet.Name;
		const facetField = typeof facet === 'string' ? facet : facet.selectionField;

		let facetSelections = store.pendingSearch.FacetSelections;

		if (!facetSelections) {
			facetSelections = {};
		}

		facetSelections[facetField] = [];

		for (const facetValue of facetValues) {
			const valueValue = typeof facetValue === 'string' ? facetValue : facetValue.Value;
			const valueLabel = typeof facetValue === 'string' ? facetValue : facetValue.Label;

			if (!valueValue) {
				console.error(`Facet ${facetName} (${facetField}) has no facet value for ${valueLabel}`);
				return;
			}

			facetSelections[facetField]!.push(valueValue);
		}

		setSearchSelections(facetSelections, store.pendingSearch.SearchWithin);
	}

	/**
	 * Entirely clears all the values of the given facet from the current selection.
	 * @param facet The facet to clear.
	 */
	function clearFacet(facet: Facet | string) {
		const facetField = typeof facet === 'string' ? facet : facet.selectionField;

		const facetSelections = store.pendingSearch.FacetSelections;

		// handle `searchWithin` facet, which isn't a facet selection but is instead a field on the
		// search request.
		if (facetField === 'searchWithin') {
			// set searchWithin to undefined to clear it
			setSearchSelections(facetSelections, /* searchWithin */ undefined);

			return;
		}

		if (!facetSelections || !facetSelections[facetField]) {
			// if there are no facet selections or the facet isn't selected at all, there's nothing to clear
			return;
		}

		delete facetSelections[facetField];

		setSearchSelections(facetSelections, store.pendingSearch.SearchWithin);
	}

	/**
	 * Clears a given facet value of the given facet from the current selection.
	 * @param facet The facet to clear.
	 * @param facetValue The facet value to clear.
	 */
	function clearFacetValue(facet: Facet | string, facetValue: Value | string) {
		const facetName = typeof facet === 'string' ? facet : facet.Name;
		const facetField = typeof facet === 'string' ? facet : facet.selectionField;

		const valueValue = typeof facetValue === 'string' ? facetValue : facetValue.Value;
		const valueLabel = typeof facetValue === 'string' ? facetValue : facetValue.Label;

		if (!valueValue) {
			console.error(`Facet ${facetName} (${facetField}) has no facet value for ${valueLabel}`);
			return;
		}

		// handle `searchWithin` facet, which isn't a facet selection but is instead a field on the
		// search request.
		if (facetField === 'searchWithin') {
			// set searchWithin to undefined to clear it
			setSearchSelections(store.pendingSearch.FacetSelections, /* searchWithin */ undefined);

			return;
		}

		const { state: selState, selectionIndex } = store.isFacetSelected(facet, facetValue);

		if (selState === FacetSelectionState.NotSelected) {
			// if there are no facet selections or the facet isn't selected at all, there's nothing to clear
			return;
		}

		const facetSelections = store.pendingSearch.FacetSelections!;

		// remove it from the selections
		facetSelections[facetField]!.splice(selectionIndex!, 1);

		if (facetSelections[facetField]!.length === 0) {
			// clean up any facets that no longer have any selected facet values
			delete facetSelections[facetField];
		}

		setSearchSelections(facetSelections, store.pendingSearch.SearchWithin);
	}

	/**
	 * Clears all selected facets from the current selection.
	 */
	function clearAllFacets(): void {
		setSearchSelections(undefined, undefined);
	}

	function getClientData() {
		let visitId = getCookie('hawk_visit_id');
		let visitorId = getCookie('hawk_visitor_id');

		if (!visitId) {
			setCookie('hawk_visit_id', createGuid(), getVisitExpiry());
			visitId = getCookie('hawk_visit_id');
		}

		if (!visitorId) {
			setCookie('hawk_visitor_id', createGuid(), getVisitorExpiry());
			visitorId = getCookie('hawk_visitor_id');
		}

		const clientData: ClientData = {
			VisitorId: visitorId || '',
			VisitId: visitId || '',
			UserAgent: navigator.userAgent,
		};
		const language = store.language;

		if (language) {
			clientData.Custom = {
				language,
			};
		}

		return clientData;
	}

	function getInitialLanguage() {
		const urlParams = new URLSearchParams(location.search);
		const language = urlParams.get('language') || config.language;
		return language;
	}

	const actor: SearchActor = {
		search,
		setSearch,
		toggleFacetValue,
		setFacetValues,
		clearFacet,
		clearFacetValue,
		clearAllFacets,
		setStore,
		getClientData,
	};

	return [store, actor];
}
