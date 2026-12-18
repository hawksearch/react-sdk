import { useTranslation } from 'react-i18next';
import React, { useEffect, useState } from 'react';
import { useHawksearch } from '../../../StoreProvider';
import { useHawkConfig } from '../../../ConfigProvider';
import { useFacet } from '../Facet';
import { deleteCookie, getCookie, getParsedObject } from '../../../../helpers/utils';

function RecentSearches() {
	const { t } = useTranslation();
	const { facet } = useFacet();
	const {
		actor,
		store: { pendingSearch },
	} = useHawksearch();
	const {
		config: { siteDirectory },
	} = useHawkConfig();
	const cookie = getCookie(facet.FacetType);
	const [recentSearch, setRecentSearch] = useState(
		parseSearchDict(getParsedObject(cookie, siteDirectory), siteDirectory)
	);

	// NOTE: If user search with the new keyword it should update the dictionary
	useEffect(() => {
		setRecentSearch(parseSearchDict(getParsedObject(cookie, siteDirectory), siteDirectory));
	}, [pendingSearch.Keyword]);

	function parseSearchDict(dict, directory: string | undefined) {
		if (directory) {
			return dict[directory] || {};
		}
		return dict;
	}

	function setKeyword(keyword) {
		actor.setSearch(
			{
				Keyword: keyword,
				IgnoreSpellcheck: false,
			},
			true,
			true
		);
	}

	function clearRecentSearch() {
		setRecentSearch([]);
		deleteCookie(facet.FacetType);
	}

	return (
		<div className="hawk-facet-rail__facet-values">
			{Object.keys(recentSearch).length ? (
				<div className="hawk-facet-rail__facet-values-recent-search">
					{Object.keys(recentSearch).map((item, index) => {
						return (
							<div key={index} onClick={() => setKeyword(item)}>
								{decodeURIComponent(item)} ({recentSearch[item]})
							</div>
						);
					})}
					<button type="button" onClick={() => clearRecentSearch()}>
						{t('Clear All')}
					</button>
				</div>
			) : (
				<div>{t('Recent searches are empty')}</div>
			)}
		</div>
	);
}

export default RecentSearches;
