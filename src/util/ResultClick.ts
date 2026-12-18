import { useHawksearch } from '../components/StoreProvider';
import TrackingEvent from '../components/TrackingEvent';
import { Result } from '../models/Search';

/**
 * Sends HawkSearch's click event for a search result. Call it from your card's click handler (the default card
 * does). The event is sent with `keepalive`, so it still arrives when the click opens another page.
 */
export function trackResultClick(event: { target?: any } | undefined, item: Result, trackingId?: string, url?: string) {
	try {
		TrackingEvent.track('click', { event, uniqueId: item.DocId, trackingId, url });
	} catch (error) {
		// tracking must never break the page
	}
}

/** A click handler for one result card: `const onClick = useResultClick(item, url)`. */
export function useResultClick(item: Result, url?: string) {
	const { store } = useHawksearch();
	return (event?: { target?: any }) =>
		trackResultClick(event, item, store.searchResults ? store.searchResults.TrackingId : undefined, url);
}
