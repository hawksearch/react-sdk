import React from 'react';
import { HawksearchConfig } from '../types/HawksearchConfig';
import { Request } from '../models/Search';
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
declare function Hawksearch(props: HawksearchProps): React.JSX.Element;
export default Hawksearch;
