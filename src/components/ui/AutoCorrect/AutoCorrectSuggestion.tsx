import React from 'react';
import { useTranslation } from 'react-i18next';
import { useHawksearch } from '../../StoreProvider';

/** "Did you mean? drop · dual": HawkSearch's spelling suggestions, each a button that searches for it. */
function AutoCorrectSuggestion() {
	const {
		store: { searchResults },
		actor: hawkActor,
	} = useHawksearch();
	const { t } = useTranslation();

	if (!searchResults || !searchResults.DidYouMean || !searchResults.DidYouMean.length) {
		return null;
	}
	return (
		<div className="hawk-autocorrect-suggestion-container">
			<div className="hawk-autocorrect-suggestion">
				<h3>{t('Did you mean?')}</h3>
				{searchResults.DidYouMean.map((keyword: string, index: number) => (
					<button
						type="button"
						className="hawk-autocorrect-suggestion__keyword"
						onClick={() => hawkActor.setSearch({ Keyword: keyword }, true, true)}
						key={index}
					>
						{keyword}
					</button>
				))}
			</div>
		</div>
	);
}

export default AutoCorrectSuggestion;
