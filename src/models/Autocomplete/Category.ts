import { Suggestion, SuggestionType, SuggestionStrategy } from './Suggestion';
import { ControllerStateAndHelpers } from 'downshift';

export class Category extends Suggestion {
	/** Display name of category (example: Men &raquo; Jackets). */
	public Value: string;
	/**
	 * URL for displaying contents of the category, ex:
	 * http://dev.hawksearch.net/sites/elasticdemo?department_nest=Jackets_4
	 */
	public Url: string;

	/** The facet value and facet parameter this category selects. */
	public FieldQSValue: string;
	public FieldQSName: string;

	/** Whether HawkSearch recommended this category (suggestions on focus). */
	public IsRecommended: boolean | null;

	public constructor(init: Category) {
		super(SuggestionType.Category);
		Object.assign(this, init);
	}
}

export class CategoryStrategy implements SuggestionStrategy {
	public handleItemChange(item: Category, downshift: ControllerStateAndHelpers<Category>): void {
		if (item.Url) {
			location.assign(item.Url);
		}
	}

	public toString(item: Category): string {
		return this ? item.Value : '';
	}
}
