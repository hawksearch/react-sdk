import { HawksearchConfig } from '../types/HawksearchConfig';

export const DEFAULT_DASHBOARD_URL = 'https://dashboard-na.hawksearch.com';

/** The path of an address, without a trailing slash: '/search/' → '/search', 'https://x.com/s?a=1' → '/s'. */
export function pathOf(address: string): string {
	const path = new URL(address, 'http://localhost').pathname;
	return path.length > 1 ? path.replace(/\/+$/, '') : '';
}

/** The configuration with every default filled in. Components read settings from this. */
export function withDefaults(config: HawksearchConfig): HawksearchConfig {
	const given = Object.fromEntries(
		Object.entries(config).filter(([, value]) => value !== undefined)
	) as HawksearchConfig;
	const searchPageUrl = given.searchPageUrl || '/search';

	return {
		dashboardUrl: DEFAULT_DASHBOARD_URL,
		removeSearchParams: true,
		negativeFacetValuePrefix: '-',
		followRedirects: true,
		updatePageMeta: true,
		trackPageLoad: true,
		autocompleteDebounce: 200,
		...given,
		searchPageUrl,
		siteDirectory: given.siteDirectory !== undefined ? pathOf(given.siteDirectory || '/') : pathOf(searchPageUrl),
		enableTrackEvent: given.enableTrackEvent ?? Boolean(given.trackEventUrl),
	};
}

/** True when the page's path is the search page or a landing page under it. */
export function isSearchPagePath(pathname: string, siteDirectory: string): boolean {
	if (!siteDirectory) return true;
	return pathname === siteDirectory || pathname === siteDirectory + '/' || pathname.startsWith(siteDirectory + '/');
}
