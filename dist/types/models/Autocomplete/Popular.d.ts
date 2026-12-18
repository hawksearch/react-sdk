import { Suggestion, SuggestionStrategy } from './Suggestion';
import { ControllerStateAndHelpers } from 'downshift';
export declare class Popular extends Suggestion {
    /** Display label for the popular search term. */
    Value: string;
    /** The URL for the link created. */
    Url: string;
    constructor(init: Popular);
}
export declare class PopularStrategy implements SuggestionStrategy {
    handleItemChange(item: Popular, downshift: ControllerStateAndHelpers<Popular>): void;
    toString(item: Popular): string;
}
