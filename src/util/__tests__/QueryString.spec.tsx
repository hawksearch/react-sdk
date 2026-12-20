import {
	parseSearchQueryString,
	getSearchQueryString,
	landingPageUrl,
	parseLocation,
	otherLandingPageUrl,
	isUnknownLandingPage,
} from '../QueryString';
import { Request } from '../../models/Search';

describe('parseSearchQueryString', () => {
	it('parses facets into arrays', () => {
		// arrange
		const queryString = 'color=black&brand=cool';

		// act
		const obj = parseSearchQueryString(queryString);

		// assert
		expect(obj).toMatchSnapshot();
	});

	it('parses facets into arrays and handles question mark', () => {
		// arrange
		const queryString = '?color=black&brand=cool';

		// act
		const obj = parseSearchQueryString(queryString);

		// assert
		expect(obj).toMatchSnapshot();
	});

	it('parses multiple facet values into arrays', () => {
		// arrange
		const queryString = 'color=black&brand=cool,kinda-cool';

		// act
		const obj = parseSearchQueryString(queryString);

		// assert
		expect(obj).toMatchSnapshot();
	});

	it('handles keyword when parsing', () => {
		// arrange
		const queryString = 'color=black&brand=cool,kinda-cool&keyword=this%20is%20my%20keyword';

		// act
		const obj = parseSearchQueryString(queryString);

		// assert
		expect(obj).toMatchSnapshot();
	});

	it('handles keyword when it has multiple values', () => {
		// arrange
		const queryString = 'keyword=this is my keyword,which should be a long string';

		// act
		const obj = parseSearchQueryString(queryString);

		// assert
		expect(obj).toMatchSnapshot();
	});

	it('handles query params with no values', () => {
		// arrange
		const queryString = 'keyword=men&brand=';

		// act
		const obj = parseSearchQueryString(queryString);

		// assert
		expect(obj).toMatchSnapshot();
	});

	it('parses search within', () => {
		// arrange
		const queryString = 'color=black&brand=cool&searchWithin=blah blah';

		// act
		const obj = parseSearchQueryString(queryString);

		// assert
		expect(obj).toMatchSnapshot();
	});
});

describe('getSearchQueryString', () => {
	it('turns arrays into query string', () => {
		expect(getSearchQueryString({ FacetSelections: { color: ['black'], brand: ['cool'] } })).toBe(
			'?color=black&brand=cool'
		);
	});

	it('turns arrays with multiple values into query string', () => {
		expect(getSearchQueryString({ FacetSelections: { color: ['black'], brand: ['cool', 'kinda-cool'] } })).toBe(
			'?color=black&brand=cool,kinda-cool'
		);
	});

	it('encodes the keyword', () => {
		const request: Partial<Request> = {
			FacetSelections: { color: ['black'], brand: ['cool', 'kinda-cool'] },
			Keyword: 'this is my keyword',
		};
		expect(getSearchQueryString(request)).toBe(
			'?keyword=this%20is%20my%20keyword&color=black&brand=cool,kinda-cool'
		);
	});

	it('encodes a keyword only once, typed or already encoded', () => {
		expect(getSearchQueryString({ Keyword: 'a&b=c #1' })).toBe('?keyword=a%26b%3Dc%20%231');
		expect(getSearchQueryString({ Keyword: 'a%26b' })).toBe('?keyword=a%26b');
		expect(getSearchQueryString({ Keyword: '50%' })).toBe('?keyword=50%25');
	});

	it('escapes commas', () => {
		const request: Partial<Request> = {
			FacetSelections: { priceslider: ['123,456'] },
			Keyword: 'this is my keyword',
		};
		expect(getSearchQueryString(request)).toBe('?keyword=this%20is%20my%20keyword&priceslider=123%2C456');
	});

	it('round-trips through parseSearchQueryString', () => {
		const request: Partial<Request> = { Keyword: 'drill & bits', FacetSelections: { brand: ['GE Industrial'] } };
		const parsed = parseSearchQueryString(getSearchQueryString(request));
		expect(decodeURIComponent(parsed.Keyword || '')).toBe('drill & bits');
		expect(parsed.FacetSelections).toEqual({ brand: ['GE Industrial'] });
	});
});

describe('parseSearchQueryString with = in a value', () => {
	it('keeps everything after the first =', () => {
		expect(parseSearchQueryString('?keyword=a%3Db&type=x=y').FacetSelections).toEqual({ type: ['x=y'] });
	});
});

describe('landingPageUrl', () => {
	it('is the path under the search directory, trailing slash kept', () => {
		expect(landingPageUrl('/search/lighting/', '/search')).toBe('/lighting/');
		expect(landingPageUrl('/search/philips-lighting/', '/search/')).toBe('/philips-lighting/');
	});

	it('is nothing on the search page itself or elsewhere', () => {
		expect(landingPageUrl('/search', '/search')).toBeUndefined();
		expect(landingPageUrl('/search/', '/search')).toBeUndefined();
		expect(landingPageUrl('/about/', '/search')).toBeUndefined();
		expect(landingPageUrl('/searching/x/', '/search')).toBeUndefined();
	});
});

describe('parseLocation', () => {
	it('keeps the keyword on a landing page', () => {
		const request = parseLocation({ pathname: '/search/lighting/', search: '?keyword=lamp' }, '/search');
		expect(request.Keyword).toBe('lamp');
		expect(request.CustomUrl).toBe('/lighting/');
	});
});

describe('otherLandingPageUrl', () => {
	it('adds or removes the trailing slash', () => {
		expect(otherLandingPageUrl('/lighting')).toBe('/lighting/');
		expect(otherLandingPageUrl('/lighting/')).toBe('/lighting');
		expect(otherLandingPageUrl('/a/b//')).toBe('/a/b');
	});
});

describe('isUnknownLandingPage', () => {
	it('is an answer with no page name, no heading and no results', () => {
		expect(isUnknownLandingPage({ Pagination: { NofResults: 0 } })).toBe(true);
		expect(isUnknownLandingPage({})).toBe(true);
	});

	it('is not a real page, even an empty one', () => {
		expect(isUnknownLandingPage({ Name: 'Lighting', Pagination: { NofResults: 0 } })).toBe(false);
		expect(isUnknownLandingPage({ PageHeading: 'Lighting' })).toBe(false);
		expect(isUnknownLandingPage({ Pagination: { NofResults: 205 } })).toBe(false);
	});
});
