import { Result } from '../Search';
import { Suggestion, SuggestionStrategy } from './Suggestion';
import { ControllerStateAndHelpers } from 'downshift';
export declare class Content extends Suggestion {
    /** Display label for the content item in Autocomplete. */
    Value: string;
    /** The URL for the link created. */
    Url: string;
    /** The display label in HTML format, if applicable. */
    Html: string;
    Results: Result;
    constructor(init: Content);
}
export declare class ContentStrategy implements SuggestionStrategy {
    handleItemChange(item: Content, downshift: ControllerStateAndHelpers<Content>): void;
    toString(item: Content): string;
}
