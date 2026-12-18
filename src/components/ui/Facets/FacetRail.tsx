import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import FacetList from './FacetList';

/** Screens at or below this width (px) show the filters folded behind the "Filter By" heading. */
export const PHONE_MAX_WIDTH = 767;

function isPhone() {
	return typeof window !== 'undefined' && window.matchMedia(`(max-width: ${PHONE_MAX_WIDTH}px)`).matches;
}

function FacetRail() {
	const { t } = useTranslation();
	const [phone, setPhone] = useState(isPhone);
	// on phones the filters start folded, so the results show first
	const [isCollapsed, setCollapsed] = useState(isPhone);

	useEffect(() => {
		const query = window.matchMedia(`(max-width: ${PHONE_MAX_WIDTH}px)`);
		const onChange = () => {
			setPhone(query.matches);
			setCollapsed(query.matches);
		};
		query.addEventListener('change', onChange);
		return () => query.removeEventListener('change', onChange);
	}, []);

	return (
		<div className={'hawk-facet-rail' + (isCollapsed ? ' hawk-facet-rail--collapsed' : '')}>
			{phone ? (
				<button
					type="button"
					className="hawk-facet-rail__heading"
					aria-expanded={!isCollapsed}
					onClick={() => setCollapsed(!isCollapsed)}
				>
					{t('Filter By')}
				</button>
			) : (
				<div className="hawk-facet-rail__heading">{t('Filter By')}</div>
			)}

			{!isCollapsed && <FacetList />}
		</div>
	);
}

export default FacetRail;
