import React, { useEffect } from 'react';
import { render, waitFor, act } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { useHawkState, SearchActor } from '../HawkState';
import { SearchStore } from '../Store';
import ConfigProvider from '../../components/ConfigProvider';
import { HawksearchConfig } from '../../types/HawksearchConfig';

// made-up engine and results: no real data
const config: HawksearchConfig = {
	clientGuid: '00000000000000000000000000000000',
	apiUrl: 'https://example.searchapi-na.hawksearch.com',
	trackPageLoad: false,
};

function searchResponse(body: Record<string, unknown> = {}) {
	return {
		Success: true,
		TrackingId: 'tracking-1',
		Results: [{ DocId: '123', Document: { name: ['Test lamp'], url: ['/p/123'] }, Score: 1 }],
		Facets: [],
		Pagination: { CurrentPage: 1, Items: [], MaxPerPage: 24, NofPages: 1, NofResults: 1 },
		Sorting: { Items: [] },
		DidYouMean: [],
		Keyword: 'lamp',
		Selections: {},
		...body,
	};
}

let fetchMock: ReturnType<typeof vi.fn>;

beforeEach(() => {
	fetchMock = vi.fn(async (url: string, init: RequestInit) => {
		const request = JSON.parse(String(init.body || '{}'));
		return new Response(JSON.stringify(searchResponse({ Keyword: request.Keyword || '' })), { status: 200 });
	});
	vi.stubGlobal('fetch', fetchMock);
});

afterEach(() => {
	vi.unstubAllGlobals();
	window.history.replaceState(null, '', '/');
});

function renderState(onReady: (store: SearchStore, actor: SearchActor) => void, initialSearch?: object) {
	function StoreComponent() {
		const [store, actor] = useHawkState(initialSearch);
		useEffect(() => {
			onReady(store, actor);
		});
		return <div data-testid="results">{store.searchResults ? store.searchResults.Results.length : 'none'}</div>;
	}
	return render(
		<ConfigProvider config={config}>
			<StoreComponent />
		</ConfigProvider>
	);
}

function searchBodies() {
	return fetchMock.mock.calls
		.filter(([url]) => String(url).includes('/api/v2/search'))
		.map(([, init]) => JSON.parse(String(init.body)));
}

describe('HawkState', () => {
	it('performs a search with fetch', async () => {
		let actor: SearchActor | undefined;
		const view = renderState((_, a) => (actor = a));
		await act(async () => actor!.setSearch({ Keyword: 'lamp' }));
		await waitFor(() => expect(view.getByTestId('results').textContent).toBe('1'));
		const body = searchBodies().pop();
		expect(body.Keyword).toBe('lamp');
		expect(body.ClientGuid).toBe(config.clientGuid);
		expect(fetchMock.mock.calls[0][0]).toBe('https://example.searchapi-na.hawksearch.com/api/v2/search');
	});

	it('a new keyword clears facets and the page (removeSearchParams default)', async () => {
		let actor: SearchActor | undefined;
		renderState((_, a) => (actor = a), { Keyword: 'lamp', PageNo: 2, FacetSelections: { brand: ['Acme'] } });
		await waitFor(() => expect(searchBodies().length).toBeGreaterThan(0));
		await act(async () => actor!.setSearch({ Keyword: 'drill' }, true, true));
		await waitFor(() => expect(searchBodies().pop().Keyword).toBe('drill'));
		const body = searchBodies().pop();
		expect(body.PageNo).toBeUndefined();
		expect(body.FacetSelections || {}).toEqual({});
	});

	it('sets requestError when the search fails', async () => {
		fetchMock.mockImplementation(async () => new Response('nope', { status: 500 }));
		let store: SearchStore | undefined;
		renderState((s) => (store = s), { Keyword: 'lamp' });
		await waitFor(() => expect(store!.requestError).toBe(true));
		expect(store!.isLoading).toBe(false);
	});
});
