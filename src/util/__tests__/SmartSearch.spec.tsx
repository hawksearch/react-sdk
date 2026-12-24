import { getSearchQueryString, parseSearchQueryString } from '../QueryString';
import { recallImage, rememberImage, toRequestType } from '../SmartSearch';

const IMAGE = 'data:image/jpeg;base64,/9j/4AAQSkZJRg==';

describe('Smart Search in the address', () => {
	beforeEach(() => sessionStorage.clear());

	it('keeps the request type', () => {
		const query = getSearchQueryString({ Keyword: 'lights for a parking lot', RequestType: 'ConceptSearch' });
		expect(query).toContain('requestType=ConceptSearch');
		expect(parseSearchQueryString(query).RequestType).toBe('ConceptSearch');
	});

	it('ignores a request type the Search API does not know', () => {
		expect(parseSearchQueryString('?keyword=a&requestType=Nonsense').RequestType).toBeUndefined();
		expect(toRequestType('UnifiedSearch')).toBe('UnifiedSearch');
	});

	it('puts an image id in the address, never the image', () => {
		const query = getSearchQueryString({ RequestType: 'ImageSearch', ImageData: IMAGE });
		expect(query).not.toContain('base64');
		expect(query).toMatch(/image=[0-9a-z]+/);
		const parsed = parseSearchQueryString(query);
		expect(parsed.RequestType).toBe('ImageSearch');
		expect(parsed.ImageData).toBe(IMAGE);
	});

	it('drops an image that is not for an image search', () => {
		const query = getSearchQueryString({ Keyword: 'drill', ImageData: IMAGE });
		expect(query).not.toContain('image=');
	});

	it('falls back to the normal results when the image is gone', () => {
		const query = getSearchQueryString({ RequestType: 'ImageSearch', ImageData: IMAGE });
		sessionStorage.clear();
		const parsed = parseSearchQueryString(query);
		expect(parsed.RequestType).toBeUndefined();
		expect(parsed.ImageData).toBeUndefined();
	});

	it('keeps an image search by description', () => {
		const parsed = parseSearchQueryString('?keyword=a%20yellow%20drill&requestType=ImageSearch');
		expect(parsed.RequestType).toBe('ImageSearch');
		expect(decodeURIComponent(parsed.Keyword || '')).toBe('a yellow drill');
	});

	it('keeps only the last five images', () => {
		const ids = [1, 2, 3, 4, 5, 6].map((n) => rememberImage(IMAGE + n));
		expect(recallImage(ids[0])).toBeUndefined();
		expect(recallImage(ids[5])).toBe(IMAGE + 6);
		expect(rememberImage(IMAGE + 6)).toBe(ids[5]);
	});
});
