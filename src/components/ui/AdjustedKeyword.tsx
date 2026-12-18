import React from 'react';
import { useTranslation } from 'react-i18next';
import { useHawksearch } from '../StoreProvider';

/** "Showing results for drill. Search instead for drll." when HawkSearch corrected the keyword. */
function AdjustedKeyword() {
	const {
		store: { searchResults },
		actor,
	} = useHawksearch();
	const { t } = useTranslation();

	if (!searchResults || !searchResults.AdjustedKeyword) {
		return null;
	}
	return (
		<p className="hawk__adjusted-keyword">
			{t('Showing results for')} <strong>{searchResults.AdjustedKeyword}</strong>. {t('Search instead for')}{' '}
			<button
				type="button"
				className="hawk__adjusted-keyword-original"
				onClick={() => actor.setSearch({ Keyword: searchResults.Keyword, IgnoreSpellcheck: true }, true, true)}
			>
				{searchResults.Keyword}
			</button>
			.
		</p>
	);
}

export default AdjustedKeyword;
