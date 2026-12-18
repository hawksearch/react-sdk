import { suggestionUrl } from '../../util/Suggestions';
import { Result } from '../Search';
import { SuggestionType, Suggestion, SuggestionStrategy } from './Suggestion';
import { ControllerStateAndHelpers } from 'downshift';

export class Content extends Suggestion {
	/** Display label for the content item in Autocomplete. */
	public Value: string;

	/** The URL for the link created. */
	public Url: string;

	/** The display label in HTML format, if applicable. */
	public Html: string;

	public Results: Result;

	public constructor(init: Content) {
		super(SuggestionType.Content);
		Object.assign(this, init);
	}
}

export class ContentStrategy implements SuggestionStrategy {
	public handleItemChange(item: Content, downshift: ControllerStateAndHelpers<Content>): void {
		// open the item's page; some engines leave Url empty and give the address in the full result
		const url = suggestionUrl(item);
		if (url) {
			location.assign(url);
		}
	}

	public toString(item: Content): string {
		return this ? item.Value : '';
	}
}
