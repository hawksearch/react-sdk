import React from 'react';
import { useHawksearch } from '../../StoreProvider';
import ToolRow from './ToolRow';
import ResultListing from './ResultListing';
import Selections from '../Facets/Selections';
import { default as DefaultResultItem, ResultItemProps } from './ResultItem';
import SearchResultsLabel from '../Facets/SearchResultsLabel';
import { useTranslation } from 'react-i18next';
import MerchandisingBanner from './MerchandisingBanner';
import Tabs from './Tabs';
import AdjustedKeyword from '../AdjustedKeyword';
import AutoCorrectSuggestion from '../AutoCorrect/AutoCorrectSuggestion';

export interface ResultsProps {
	ResultItem?: React.ComponentType<ResultItemProps>;
}

function Results({ ResultItem = DefaultResultItem }: ResultsProps) {
	const {
		store: { isLoading, searchResults, requestError },
	} = useHawksearch();

	const { t } = useTranslation();

	if (requestError) {
		return (
			<p className="hawk-results__error" role="alert">
				{t('An error occurred while searching for your results. Please contact the site administrator.')}
			</p>
		);
	}

	// end of overrides
	if ((!searchResults || searchResults.Results.length === 0) && !isLoading) {
		return (
			<div className="hawk-results hawk-results--empty">
				<p className="hawk-results__no-results">{t('No Results')}</p>
				<AutoCorrectSuggestion />
			</div>
		);
	}

	return (
		<div className="hawk-results">
			<SearchResultsLabel />
			<AdjustedKeyword />
			<AutoCorrectSuggestion />

			<div className="hawk-preview__bannerTop">
				<MerchandisingBanner BannerZone="Top" />
			</div>

			<Selections />

			<Tabs />

			<div className="hawk-results__top-tool-row">
				<ToolRow />
			</div>

			<ResultListing ResultItem={ResultItem} />

			<div className="hawk-preview__bannerBottom">
				<MerchandisingBanner BannerZone="Bottom" />
				<MerchandisingBanner BannerZone="Bottom2" />
				<MerchandisingBanner BannerZone="BannerBottom2" />
			</div>

			<div className="hawk-results__bottom-tool-row">
				<ToolRow />
			</div>
		</div>
	);
}

export default Results;
