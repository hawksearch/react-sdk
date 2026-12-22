import { absoluteUrl, decodeEntities, firstValue, resultField } from '../ResultFields';
import { suggestionImage, suggestionItemId, suggestionUrl } from '../Suggestions';
import { formatNumber, parseNumber } from '../../components/ui/Facets/SliderNumericInputs';
import { toDateTimeLocal } from '../Dates';
import { isSearchPagePath, withDefaults } from '../Config';
import { Result } from '../../models/Search';

// made-up items, no real data
const item = new Result({
	DocId: '1',
	Document: { name: ['Acme&amp;reg; Lamp'], link: ['/p/1'], imageurl: ['/img/1.jpg'], brand: ['Acme'] },
} as any);

describe('result fields', () => {
	it('finds the default fields', () => {
		expect(resultField(item, 'title')).toBe('Acme&amp;reg; Lamp');
		expect(resultField(item, 'url')).toBe('/p/1');
		expect(resultField(item, 'image')).toBe('/img/1.jpg');
		expect(resultField(item, 'description')).toBeUndefined();
	});

	it('uses resultFields from the configuration', () => {
		const config = { clientGuid: 'x', apiUrl: 'y', resultFields: { description: 'brand' } };
		expect(resultField(item, 'description', config)).toBe('Acme');
		expect(firstValue(item, ['missing', 'brand'])).toBe('Acme');
	});

	it('makes relative addresses absolute with websiteUrl', () => {
		expect(absoluteUrl('/p/1', 'https://shop.example.com/')).toBe('https://shop.example.com/p/1');
		expect(absoluteUrl('p/1', 'https://shop.example.com')).toBe('https://shop.example.com/p/1');
		expect(absoluteUrl('https://other.example.com/x', 'https://shop.example.com')).toBe(
			'https://other.example.com/x'
		);
		expect(absoluteUrl('//cdn.example.com/x', 'https://shop.example.com')).toBe('//cdn.example.com/x');
		expect(absoluteUrl('/p/1')).toBe('/p/1');
	});

	it('decodes entities as text, without rendering HTML', () => {
		expect(decodeEntities('Acme&amp;reg; Lamp')).toBe('Acme® Lamp');
		expect(decodeEntities('<img src=x onerror=alert(1)>Lamp')).toBe('Lamp');
		expect(decodeEntities('50% off')).toBe('50% off');
	});
});

describe('suggestions', () => {
	it('reads the image from the HTML Thumb, an object or the full result', () => {
		expect(suggestionImage({ Thumb: "<img class='x' src='https://cdn.example.com/a.jpg' />" })).toBe(
			'https://cdn.example.com/a.jpg'
		);
		expect(suggestionImage({ Thumb: { Url: 'https://cdn.example.com/b.jpg' } })).toBe(
			'https://cdn.example.com/b.jpg'
		);
		expect(suggestionImage({ Thumb: '', Results: { Document: { imageurl: ['/c.jpg'] } } })).toBe('/c.jpg');
	});

	it('falls back to the full result for an empty Url', () => {
		expect(suggestionUrl({ Url: '', Results: { Document: { url: ['https://shop.example.com/p/2'] } } })).toBe(
			'https://shop.example.com/p/2'
		);
		expect(suggestionUrl({ Url: '' })).toBeUndefined();
	});
});

describe('numeric inputs', () => {
	it('formats currency and reads typed amounts back', () => {
		expect(formatNumber('1.5', true, '$', 2)).toBe('$1.50');
		expect(formatNumber('1200', true, '$', 2)).toBe('$1,200');
		expect(formatNumber('3.14159', false, '', 2)).toBe('3.14');
		expect(parseNumber('$1,200.50')).toBe('1200.50');
	});
});

describe('dates', () => {
	it('formats for datetime-local inputs', () => {
		expect(toDateTimeLocal(new Date(2026, 11, 18, 9, 5))).toBe('2026-12-18T09:05');
		expect(toDateTimeLocal('not a date')).toBe('');
	});
});

describe('configuration', () => {
	it('fills in defaults', () => {
		const config = withDefaults({ clientGuid: 'x', apiUrl: 'https://example.searchapi-na.hawksearch.com' });
		expect(config.searchPageUrl).toBe('/search');
		expect(config.siteDirectory).toBe('/search');
		expect(config.removeSearchParams).toBe(true);
		expect(config.enableTrackEvent).toBe(false);
		const tracked = withDefaults({
			clientGuid: 'x',
			apiUrl: 'y',
			trackEventUrl: 'https://t.example.com/api/trackevent',
		});
		expect(tracked.enableTrackEvent).toBe(true);
	});

	it('knows the search page and its landing pages', () => {
		expect(isSearchPagePath('/search', '/search')).toBe(true);
		expect(isSearchPagePath('/search/lighting/', '/search')).toBe(true);
		expect(isSearchPagePath('/about/', '/search')).toBe(false);
	});
});

describe('suggestion item id (Instant Engage trending-item clicks)', () => {
	// made-up suggestions: autocomplete answers have no DocId, only the full Document
	const withKey = { ProductName: 'Lamp', Results: { Document: { key: ['126'], name: ['Lamp'] } } };
	const withId = { ProductName: 'Lamp', Results: { Document: { id: ['Item_1'], key: ['126'] } } };

	it('reads id, then key, by default', () => {
		expect(suggestionItemId(withId)).toBe('Item_1');
		expect(suggestionItemId(withKey)).toBe('126');
	});

	it('uses DocId when there is one, and resultFields.id when set', () => {
		expect(suggestionItemId({ Results: { DocId: 'd1', Document: { key: ['126'] } } })).toBe('d1');
		const config = { clientGuid: 'x', apiUrl: 'y', resultFields: { id: 'sku' } };
		expect(suggestionItemId({ Results: { Document: { sku: ['S-1'], id: ['Item_1'] } } }, config)).toBe('S-1');
	});

	it('is undefined without a full result', () => {
		expect(suggestionItemId({ ProductName: 'Lamp' } as any)).toBeUndefined();
	});
});
