import { useTranslation } from 'react-i18next';
import React from 'react';

import { useHawksearch } from '../../../StoreProvider';

function ItemsPerPage() {
	const { t } = useTranslation();
	const {
		store: { searchResults, pendingSearch },
		actor,
	} = useHawksearch();

	function onChange(event: React.ChangeEvent<HTMLSelectElement>) {
		actor.setSearch({
			MaxPerPage: Number(event.currentTarget.value),
			PageNo: 1, // if we change our max items per page, reset to page 1
		});
	}

	const items = searchResults ? searchResults.Pagination.Items : [];
	const selected = items.find((item) => item.Selected);
	const value = pendingSearch.MaxPerPage || (selected ? selected.PageSize : items.length ? items[0].PageSize : 12);

	return (
		<div className="hawk-items-per-page">
			<select value={value} onChange={onChange} aria-label={t('Items per page')}>
				{searchResults ? (
					searchResults.Pagination.Items.map((paginationItem) => (
						<option key={paginationItem.PageSize} value={paginationItem.PageSize}>
							{paginationItem.Label}
						</option>
					))
				) : (
					<option value={12}>{t('12 Items Per Page')}</option>
				)}
			</select>
		</div>
	);
}

export default ItemsPerPage;
