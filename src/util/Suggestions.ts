import { HawksearchConfig } from '../types/HawksearchConfig';
import { absoluteUrl, DEFAULT_RESULT_FIELDS } from './ResultFields';

interface SuggestionItem {
	Url?: string;
	Thumb?: string | { Url?: string };
	Results?: { DocId?: string; Document?: { [field: string]: any[] } };
}

function documentValue(item: SuggestionItem, fields: string | string[] | undefined): string | undefined {
	const document = item.Results && item.Results.Document;
	if (!document || !fields) {
		return undefined;
	}
	for (const field of Array.isArray(fields) ? fields : [fields]) {
		const values = document[field];
		if (values && values.length && values[0]) {
			return String(values[0]);
		}
	}
	return undefined;
}

/**
 * The image of a product suggestion. The Autocomplete API sends `Thumb` as HTML (`<img src='…'>`), sometimes as
 * an object with `Url`; otherwise the image field of the full result (DisplayFullResponse) is used.
 */
export function suggestionImage(item: SuggestionItem, config?: HawksearchConfig): string | undefined {
	let address: string | undefined;
	if (item.Thumb && typeof item.Thumb === 'object') {
		address = item.Thumb.Url;
	} else if (typeof item.Thumb === 'string') {
		const match = item.Thumb.match(/src\s*=\s*["']([^"']+)["']/i);
		address = match ? match[1] : /^(https?:)?\/\//i.test(item.Thumb.trim()) ? item.Thumb.trim() : undefined;
	}
	if (!address) {
		address = documentValue(
			item,
			(config && config.resultFields && config.resultFields.image) || DEFAULT_RESULT_FIELDS.image
		);
	}
	return absoluteUrl(address, config && config.websiteUrl);
}

/** The page a product or content suggestion opens: its `Url`, or the url field of the full result. */
export function suggestionUrl(item: SuggestionItem, config?: HawksearchConfig): string | undefined {
	const address =
		item.Url ||
		documentValue(item, (config && config.resultFields && config.resultFields.url) || DEFAULT_RESULT_FIELDS.url);
	return absoluteUrl(address, config && config.websiteUrl);
}

/**
 * The unique ID of a product suggestion, for the trending-item click event. Autocomplete answers have no `DocId`,
 * so it comes from the `resultFields.id` field of the full result (DisplayFullResponse); undefined if there is none.
 */
export function suggestionItemId(item: SuggestionItem, config?: HawksearchConfig): string | undefined {
	if (item.Results && item.Results.DocId) {
		return item.Results.DocId;
	}
	return documentValue(item, (config && config.resultFields && config.resultFields.id) || DEFAULT_RESULT_FIELDS.id);
}
