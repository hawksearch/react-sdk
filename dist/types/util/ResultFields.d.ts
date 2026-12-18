import { Result } from '../models/Search';
import { HawksearchConfig, ResultFields } from '../types/HawksearchConfig';
export declare const DEFAULT_RESULT_FIELDS: Required<Omit<ResultFields, 'description'>> & Pick<ResultFields, 'description'>;
/** The first of the given fields that has a value on this result. */
export declare function firstValue(item: Result, fields: string | string[] | undefined): string | undefined;
/** The value of a result field (title, url, image, description), using `resultFields` from the configuration. */
export declare function resultField(item: Result, kind: keyof ResultFields, config?: HawksearchConfig): string | undefined;
/** Puts `websiteUrl` in front of a relative address ("/p/123" → "https://shop.example.com/p/123"). */
export declare function absoluteUrl(address: string | undefined, websiteUrl?: string): string | undefined;
/**
 * Turns HTML entities in index data ("Philips&amp;reg;") into text ("Philips®"), without rendering any HTML:
 * tags are removed, nothing runs.
 */
export declare function decodeEntities(text: string | undefined): string;
