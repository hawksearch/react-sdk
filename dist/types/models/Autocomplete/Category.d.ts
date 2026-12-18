import { Suggestion, SuggestionStrategy } from './Suggestion';
import { ControllerStateAndHelpers } from 'downshift';
export declare class Category extends Suggestion {
    /** Display name of category (example: Men &raquo; Jackets). */
    Value: string;
    /**
     * URL for displaying contents of the category, ex:
     * http://dev.hawksearch.net/sites/elasticdemo?department_nest=Jackets_4
     */
    Url: string;
    /** The facet value and facet parameter this category selects. */
    FieldQSValue: string;
    FieldQSName: string;
    /** Whether HawkSearch recommended this category (suggestions on focus). */
    IsRecommended: boolean | null;
    constructor(init: Category);
}
export declare class CategoryStrategy implements SuggestionStrategy {
    handleItemChange(item: Category, downshift: ControllerStateAndHelpers<Category>): void;
    toString(item: Category): string;
}
