import React, { useEffect } from 'react';
import { useHawksearch } from '../../StoreProvider';
import { useHawkConfig } from '../../ConfigProvider';

/** The engine's Tab facet (e.g. Products / Blog Posts) as a row of tabs above the results. */
function Tabs() {
	const {
		actor: hawkActor,
		store: { searchResults },
	} = useHawksearch();
	const { config } = useHawkConfig();

	const tabFacet = searchResults && searchResults.Facets.find((facet) => facet.FieldType === 'tab');

	useEffect(() => {
		if (
			tabFacet &&
			tabFacet.Values.filter((t) => t.Selected).length === 0 &&
			config.tabConfig &&
			config.tabConfig.alwaysOn
		) {
			hawkActor.setFacetValues(tabFacet, [tabFacet.Values[0]]);
		}
	}, [tabFacet]);

	if (!tabFacet || tabFacet.Values.length === 0) {
		return null;
	}

	return (
		<div className="hawk-preview__results_tabs">
			<ul className="hawk-tabs" role="tablist">
				{tabFacet.Values.map((tabValue, index) => (
					<li
						className={'hawk-tabs__item' + (tabValue.Selected ? ' active' : '')}
						key={`results_type_tab_${index}`}
					>
						<button
							type="button"
							role="tab"
							aria-selected={Boolean(tabValue.Selected)}
							className="hawk-tabs__link"
							onClick={() => hawkActor.setFacetValues(tabFacet, [tabValue])}
						>
							{tabValue.Label}
							{typeof tabValue.Count === 'number' && (
								<span className="hawk-tabs__count"> ({tabValue.Count})</span>
							)}
						</button>
					</li>
				))}
			</ul>
		</div>
	);
}

export default Tabs;
