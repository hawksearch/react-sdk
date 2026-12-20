// @vitest-environment node
import React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { Hawksearch, SearchBox, FacetRail, Results } from '../../index';

const config = { clientGuid: 'abc', apiUrl: 'https://demo.searchapi-na.hawksearch.com' };

describe('Hawksearch on a server (Next.js, Remix…)', () => {
	it('renders without a browser: nothing, or the fallback', () => {
		expect(typeof window).toBe('undefined');
		const tree = (fallback?: React.ReactNode) => (
			<Hawksearch config={config} fallback={fallback}>
				<SearchBox />
				<FacetRail />
				<Results />
			</Hawksearch>
		);
		expect(renderToString(tree())).toBe('');
		expect(renderToString(tree(<p className="loading">Loading search…</p>))).toBe(
			'<p class="loading">Loading search…</p>'
		);
	});
});
