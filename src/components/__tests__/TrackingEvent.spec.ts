import TrackingEvent from '../TrackingEvent';

// Instant Engage clicks: what the Tracking API accepts (checked against a live engine: an empty Keyword or a missing
// ItemId gets HTTP 400). Nothing is sent here: fetch is mocked.
describe('autocomplete tracking events', () => {
	let fetch;
	const sent = () => fetch.mock.calls.map(([, init]) => JSON.parse(init.body));
	const data = (event) => JSON.parse(atob(event.EventData));

	beforeEach(() => {
		fetch = vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response('', { status: 200 }));
		TrackingEvent.configure({ clientGuid: 'made-up-guid', trackEventUrl: 'https://example.test/api/trackevent' });
	});
	afterEach(() => vi.restoreAllMocks());

	it('sends an autocomplete click for what the visitor typed', async () => {
		TrackingEvent.track('autocompleteclick', { keyword: 'lamp', suggestType: 3, name: 'Desk lamp', url: '/p/1' });
		await Promise.resolve();
		expect(sent()).toHaveLength(1);
		expect(sent()[0].EventType).toBe(11);
		expect(data(sent()[0])).toEqual({ Keyword: 'lamp', Name: 'Desk lamp', SuggestType: 3, Url: '/p/1' });
	});

	it('sends no autocomplete click when nothing was typed (Instant Engage)', async () => {
		TrackingEvent.track('autocompleteclick', {
			keyword: '',
			suggestType: 1,
			name: 'lamp',
			url: '/search?keyword=lamp',
		});
		TrackingEvent.track('autocompleteclick', { keyword: '  ', suggestType: 3, name: 'Desk lamp', url: '/p/1' });
		await Promise.resolve();
		expect(fetch).not.toHaveBeenCalled();
	});

	it('sends a trending-item click only with an item ID', async () => {
		TrackingEvent.track('autocompleteitemclick', { itemId: undefined, url: '/p/1' });
		TrackingEvent.track('autocompleteitemclick', { itemId: '126', url: '/p/1' });
		await Promise.resolve();
		expect(sent()).toHaveLength(1);
		expect(sent()[0].EventType).toBe(18);
		expect(data(sent()[0])).toEqual({ ItemId: '126', Url: '/p/1' });
	});
});
