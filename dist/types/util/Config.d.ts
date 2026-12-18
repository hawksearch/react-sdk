import { HawksearchConfig } from '../types/HawksearchConfig';
export declare const DEFAULT_DASHBOARD_URL = "https://dashboard-na.hawksearch.com";
/** The path of an address, without a trailing slash: '/search/' → '/search', 'https://x.com/s?a=1' → '/s'. */
export declare function pathOf(address: string): string;
/** The configuration with every default filled in. Components read settings from this. */
export declare function withDefaults(config: HawksearchConfig): HawksearchConfig;
/** True when the page's path is the search page or a landing page under it. */
export declare function isSearchPagePath(pathname: string, siteDirectory: string): boolean;
