import { HawksearchConfig } from '../types/HawksearchConfig';
interface SuggestionItem {
    Url?: string;
    Thumb?: string | {
        Url?: string;
    };
    Results?: {
        Document?: {
            [field: string]: any[];
        };
    };
}
/**
 * The image of a product suggestion. The Autocomplete API sends `Thumb` as HTML (`<img src='…'>`), sometimes as
 * an object with `Url`; otherwise the image field of the full result (DisplayFullResponse) is used.
 */
export declare function suggestionImage(item: SuggestionItem, config?: HawksearchConfig): string | undefined;
/** The page a product or content suggestion opens: its `Url`, or the url field of the full result. */
export declare function suggestionUrl(item: SuggestionItem, config?: HawksearchConfig): string | undefined;
export {};
