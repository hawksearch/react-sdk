import { Result } from '../Search';
import { Suggestion, SuggestionStrategy } from './Suggestion';
import { ControllerStateAndHelpers } from 'downshift';
export declare class Product extends Suggestion {
    /** Name of the item (if applicable). */
    ProductName: string;
    Sku: string;
    /** URL of image of the item (if applicable). */
    Thumb: string;
    /** URL of product page (if applicable). */
    Url: string;
    /** HTML to display the item in autocomplete. */
    Html: string;
    /**
     * This will only be populated if the request parameter @see Request.DisplayFullResponse is sent
     * as `true`.
     */
    Results: Result;
    constructor(init: Product);
}
export declare class ProductStrategy implements SuggestionStrategy {
    handleItemChange(item: Product, downshift: ControllerStateAndHelpers<Product>): void;
    toString(item: Product): string;
}
