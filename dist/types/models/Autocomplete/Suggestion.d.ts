import { ControllerStateAndHelpers } from 'downshift';
export declare enum SuggestionType {
    Product = "product",
    Category = "category",
    Content = "content",
    Popular = "popular"
}
export declare abstract class Suggestion {
    SuggestionType: SuggestionType;
    constructor(suggestionType: SuggestionType);
}
export interface SuggestionStrategy {
    handleItemChange(item: Suggestion, downshift: ControllerStateAndHelpers<Suggestion>): void;
    toString(item: Suggestion): string;
}
export interface SuggestionStrategyMatch {
    SuggestionType: SuggestionType;
    SuggestionStrategy: SuggestionStrategy;
}
