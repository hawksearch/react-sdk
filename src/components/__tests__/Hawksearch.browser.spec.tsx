import React, { act } from 'react';
import { renderToString } from 'react-dom/server';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { Hawksearch, useHawksearch } from '../../index';

// Tells React these tests drive rendering with act()
(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

const config = { clientGuid: 'abc', apiUrl: 'https://demo.searchapi-na.hawksearch.com', siteDirectory: '/search' };

function answer(body: object) {
	return Promise.resolve(
		new Response(JSON.stringify(body), { status: 200, headers: { 'Content-Type': 'application/json' } })
	);
}

const landing = {
	Success: true,
	Name: 'Lighting',
	PageHeading: 'Lighting',
	Results: [],
	Facets: [],
	Selections: {},
	Pagination: { NofResults: 205, CurrentPage: 1, MaxPerPage: 24, NofPages: 9, Items: [] },
	Sorting: { Items: [] },
	Merchandising: { Items: [] },
	FeaturedItems: { Items: [] },
};
const unknown = { ...landing, Name: '', PageHeading: '', Pagination: { ...landing.Pagination, NofResults: 0 } };

function PageName() {
	const { store } = useHawksearch();
	return <h1 id="name">{store.searchResults ? store.searchResults.Name : 'loading'}</h1>;
}

describe('Hawksearch in the browser', () => {
	let el: HTMLDivElement;
	beforeEach(() => {
		el = document.createElement('div');
		document.body.appendChild(el);
	});
	afterEach(() => {
		el.remove();
		vi.restoreAllMocks();
		history.replaceState(null, '', '/');
	});

	it('hydrates server HTML without mismatch warnings, then renders the SDK', async () => {
		const fetch = vi.spyOn(globalThis, 'fetch').mockImplementation(() => answer(landing));
		const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
		history.replaceState(null, '', '/search/lighting/');
		const tree = (
			<Hawksearch config={config} fallback={<p>Loading</p>}>
				<PageName />
			</Hawksearch>
		);
		el.innerHTML = renderToString(tree);
		expect(el.innerHTML).toBe('<p>Loading</p>');
		await act(async () => {
			hydrateRoot(el, tree);
		});
		await act(async () => {
			await new Promise((r) => setTimeout(r, 0));
		});
		expect(el.querySelector('#name')?.textContent).toBe('Lighting');
		expect(errors).not.toHaveBeenCalled();
		expect(fetch).toHaveBeenCalled();
	});

	it('renders at once without a server (createRoot)', async () => {
		vi.spyOn(globalThis, 'fetch').mockImplementation(() => new Promise(() => {}));
		await act(async () => {
			createRoot(el).render(
				<Hawksearch config={config} fallback={<p>Loading</p>}>
					<PageName />
				</Hawksearch>
			);
		});
		expect(el.querySelector('#name')).not.toBeNull();
		expect(el.textContent).not.toContain('Loading');
	});

	it('retries an unknown landing page with the trailing slash added', async () => {
		const sent: string[] = [];
		vi.spyOn(globalThis, 'fetch').mockImplementation((_url, init) => {
			const custom = JSON.parse(String((init as RequestInit).body)).CustomUrl;
			sent.push(custom);
			return answer(custom === '/lighting/' ? landing : unknown);
		});
		history.replaceState(null, '', '/search/lighting');
		await act(async () => {
			createRoot(el).render(
				<Hawksearch config={{ ...config, trackPageLoad: false }}>
					<PageName />
				</Hawksearch>
			);
		});
		await act(async () => {
			await new Promise((r) => setTimeout(r, 0));
		});
		expect(sent).toEqual(['/lighting', '/lighting/']);
		expect(el.querySelector('#name')?.textContent).toBe('Lighting');
	});

	it('asks once when the landing page is known', async () => {
		const sent: string[] = [];
		vi.spyOn(globalThis, 'fetch').mockImplementation((_url, init) => {
			sent.push(JSON.parse(String((init as RequestInit).body)).CustomUrl);
			return answer(landing);
		});
		history.replaceState(null, '', '/search/lighting/');
		await act(async () => {
			createRoot(el).render(
				<Hawksearch config={{ ...config, trackPageLoad: false }}>
					<PageName />
				</Hawksearch>
			);
		});
		await act(async () => {
			await new Promise((r) => setTimeout(r, 0));
		});
		expect(sent).toEqual(['/lighting/']);
	});
});
