import React from 'react';

import PlaceholderImage from './PlaceholderImage';

function PlaceholderItem() {
	return (
		<li className="hawk-results__item hawk-results__item--placeholder" aria-hidden="true">
			<div className="hawk-results__item-image">
				<PlaceholderImage showSpinner={false} />
			</div>

			<div className="hawk-results__item-name">
				<div className="hawk-results__item-name-placeholder" />
			</div>
		</li>
	);
}

export default PlaceholderItem;
