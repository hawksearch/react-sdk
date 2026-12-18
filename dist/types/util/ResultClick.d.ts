import { Result } from '../models/Search';
/**
 * Sends HawkSearch's click event for a search result. Call it from your card's click handler (the default card
 * does). The event is sent with `keepalive`, so it still arrives when the click opens another page.
 */
export declare function trackResultClick(event: {
    target?: any;
} | undefined, item: Result, trackingId?: string, url?: string): void;
/** A click handler for one result card: `const onClick = useResultClick(item, url)`. */
export declare function useResultClick(item: Result, url?: string): (event?: {
    target?: any;
}) => void;
