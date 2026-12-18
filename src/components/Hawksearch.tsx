import React, { useEffect, useMemo, useState } from 'react';

import ConfigProvider from './ConfigProvider';
import StoreProvider from './StoreProvider';
import { HawksearchConfig } from '../types/HawksearchConfig';
import { Request } from '../models/Search';
import TrackingEvent from './TrackingEvent';
import { createWidgetId } from '../helpers/utils';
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
	children: React.ReactNode;
}

let pageLoadSent = false;

function Hawksearch(props: HawksearchProps) {
	const [widgetId] = useState(createWidgetId);
	const config = useMemo(() => withDefaults(props.config), [props.config]);

	// Tracking settings are shared by every widget on the page
	TrackingEvent.configure(config);

	const onSearchPage = isSearchPagePath(location.pathname, config.siteDirectory || '');
	const [initialSearch] = useState<Partial<Request>>(() => {
		if (props.initialSearch) {
			return props.initialSearch;
		}
		return onSearchPage ? parseLocation(location, config.siteDirectory || '') : {};
	});

	useEffect(() => {
		// The page-load event, once per page, from the search page or a landing page
		if (!onSearchPage || config.trackPageLoad === false || pageLoadSent) {
			return;
		}
		pageLoadSent = true;
		const isLanding = Boolean(landingPageUrl(location.pathname, config.siteDirectory || ''));
		TrackingEvent.track('pageload', { pageType: isLanding ? 'landing' : 'custom' });
	}, []);

	return (
		<ConfigProvider config={props.config}>
			<StoreProvider initialSearch={initialSearch} widgetId={widgetId}>
				{props.children}
			</StoreProvider>
		</ConfigProvider>
	);
}

export default Hawksearch;
