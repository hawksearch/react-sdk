import React, { useId, useLayoutEffect, useMemo, useState, useSyncExternalStore } from 'react';

import ConfigProvider from './ConfigProvider';
import StoreProvider from './StoreProvider';
import { HawksearchConfig } from '../types/HawksearchConfig';
import { Request } from '../models/Search';
import TrackingEvent from './TrackingEvent';
import { parseLocation } from '../util/QueryString';
import { isSearchPagePath, withDefaults } from '../util/Config';
import { landingPageUrl } from '../util/QueryString';

export interface HawksearchProps {
	/** Global configuration. */
	config: HawksearchConfig;
	/**
	 * The first search to run. By default it comes from the address, and only on the search page (`siteDirectory`)
	 * and the landing pages under it: on other pages (e.g. with only a `GlobalSearchBox`) no search runs.
	 */
	initialSearch?: Partial<Request>;
	/**
	 * What to show while the page is rendered on a server (Next.js, Remix…) and until it runs in the browser.
	 * Default: nothing. The SDK reads the page's address and cookies, so it renders in the browser only.
	 */
	fallback?: React.ReactNode;
	children: React.ReactNode;
}

// The address the page-load event was last sent for: once per page, also with client-side navigation (Next.js)
let pageLoadSentFor: string | null = null;

const subscribeNothing = () => () => {};

/**
 * True in the browser; false on a server and while server-rendered HTML is hydrated, so both render the same.
 * A page rendered only in the browser (createRoot) gets true from its first render.
 */
function useInBrowser(): boolean {
	return useSyncExternalStore(
		subscribeNothing,
		() => true,
		() => false
	);
}

function Hawksearch(props: HawksearchProps) {
	if (!useInBrowser()) {
		return <>{props.fallback ?? null}</>;
	}
	return <HawksearchInBrowser {...props} />;
}

function HawksearchInBrowser(props: HawksearchProps) {
	const widgetId = useId();
	const config = useMemo(() => withDefaults(props.config), [props.config]);

	// Tracking settings are shared by every widget on the page
	TrackingEvent.configure(config);

	// The first search, from the address. It is read once the page is committed, not while rendering: with
	// client-side navigation (Next.js links) React renders the new page before the address changes.
	const [initialSearch, setInitialSearch] = useState<Partial<Request> | null>(props.initialSearch ?? null);

	useLayoutEffect(() => {
		const onSearchPage = isSearchPagePath(location.pathname, config.siteDirectory || '');
		if (!props.initialSearch) {
			setInitialSearch(onSearchPage ? parseLocation(location, config.siteDirectory || '') : {});
		}

		// The page-load event, once per page, from the search page or a landing page
		const page = location.pathname + location.search;
		if (!onSearchPage || config.trackPageLoad === false || pageLoadSentFor === page) {
			return;
		}
		pageLoadSentFor = page;
		const isLanding = Boolean(landingPageUrl(location.pathname, config.siteDirectory || ''));
		TrackingEvent.track('pageload', { pageType: isLanding ? 'landing' : 'custom' });
	}, []);

	if (!initialSearch) {
		return <>{props.fallback ?? null}</>;
	}

	return (
		<ConfigProvider config={props.config}>
			<StoreProvider initialSearch={initialSearch} widgetId={widgetId}>
				{props.children}
			</StoreProvider>
		</ConfigProvider>
	);
}

export default Hawksearch;
