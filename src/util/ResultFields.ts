import { Result } from '../models/Search';
import { HawksearchConfig, ResultFields } from '../types/HawksearchConfig';

export const DEFAULT_RESULT_FIELDS: Required<Omit<ResultFields, 'description'>> & Pick<ResultFields, 'description'> = {
	title: ['title', 'name', 'itemname'],
	url: ['url', 'link'],
	image: ['image', 'imageurl', 'thumbnail'],
	description: undefined,
	id: ['id', 'key'],
};

/** The first of the given fields that has a value on this result. */
export function firstValue(item: Result, fields: string | string[] | undefined): string | undefined {
	if (!fields) {
		return undefined;
	}
	for (const field of Array.isArray(fields) ? fields : [fields]) {
		const value = item.getDocumentValue(field);
		if (value !== undefined && value !== null && String(value) !== '') {
			return String(value);
		}
	}
	return undefined;
}

/** The value of a result field (title, url, image, description), using `resultFields` from the configuration. */
export function resultField(item: Result, kind: keyof ResultFields, config?: HawksearchConfig): string | undefined {
	const configured = config && config.resultFields && config.resultFields[kind];
	return firstValue(item, configured || DEFAULT_RESULT_FIELDS[kind]);
}

/** Puts `websiteUrl` in front of a relative address ("/p/123" → "https://shop.example.com/p/123"). */
export function absoluteUrl(address: string | undefined, websiteUrl?: string): string | undefined {
	if (!address || !websiteUrl || /^([a-z][a-z0-9+.-]*:|\/\/)/i.test(address)) {
		return address;
	}
	return websiteUrl.replace(/\/+$/, '') + (address.startsWith('/') ? '' : '/') + address;
}

/**
 * Turns HTML entities in index data ("Philips&amp;reg;") into text ("Philips®"), without rendering any HTML:
 * tags are removed, nothing runs.
 */
export function decodeEntities(text: string | undefined): string {
	if (!text) {
		return '';
	}
	if (!/[&<]/.test(text) || typeof DOMParser === 'undefined') {
		return text;
	}
	let decoded = text;
	// entities are sometimes encoded twice (&amp;reg;): decode until stable, at most 3 times
	for (let i = 0; i < 3; i++) {
		const next = new DOMParser().parseFromString(decoded, 'text/html').documentElement.textContent || '';
		if (next === decoded) {
			break;
		}
		decoded = next;
	}
	return decoded;
}
