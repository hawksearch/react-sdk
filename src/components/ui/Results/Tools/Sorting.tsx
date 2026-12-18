import React from 'react';

import { useHawksearch } from '../../../StoreProvider';
import { useTranslation } from 'react-i18next';

function Sorting() {
	const {
		store: { searchResults, pendingSearch },
		actor,
	} = useHawksearch();

	const { t } = useTranslation();

	function onChange(event: React.ChangeEvent<HTMLSelectElement>) {
		actor.setSearch({
			SortBy: event.currentTarget.value,
		});
	}

	const items = searchResults ? searchResults.Sorting.Items : [];
	const selected = items.find((item) => item.Selected);
	const value = pendingSearch.SortBy || (selected ? selected.Value : items.length ? items[0].Value : 'score');

	return (
		<div className="hawk-sorting">
			<span id="sort-label" className="hawk-sorting__label">
				{t('Sort By')}
			</span>

			<select value={value} onChange={onChange} aria-labelledby="sort-label">
				{searchResults ? (
					searchResults.Sorting.Items.map((sortingItem) => (
						<option key={sortingItem.Value} value={sortingItem.Value}>
							{sortingItem.Label}
						</option>
					))
				) : (
					<option value="score">{t('Best Match')}</option>
				)}
			</select>
		</div>
	);
}

export default Sorting;
