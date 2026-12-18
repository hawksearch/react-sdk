import React from 'react';
import { Result } from '../../../models/Search';
import ResultImage from './ResultImage';
import { useHawkConfig } from '../../ConfigProvider';
import { absoluteUrl, decodeEntities, resultField } from '../../../util/ResultFields';
import { useResultClick } from '../../../util/ResultClick';

export interface ResultItemProps {
	item: Result;
}

/**
 * The default result card: image, title and (optionally) a description line, linked to the item's page.
 * Fields are found automatically (title/name/itemname, url/link, image/imageurl/thumbnail) or set with
 * `resultFields` in the configuration. Clicking it sends HawkSearch's click event.
 */
function ResultItem({ item }: ResultItemProps) {
	const { config } = useHawkConfig();
	const title = decodeEntities(resultField(item, 'title', config));
	const url = absoluteUrl(resultField(item, 'url', config), config.websiteUrl);
	const description = decodeEntities(resultField(item, 'description', config));
	const onClick = useResultClick(item, url);

	const body = (
		<>
			<ResultImage item={item} imageTitle={title} />
			<div className="hawk-results__item-name">
				<span>{title}</span>
			</div>
			{description && <p className="hawk-results__item-description">{description}</p>}
		</>
	);

	return (
		<li className="hawk-results__item" onClick={onClick}>
			{url ? (
				<a className="hawk-results__item-link" href={url}>
					{body}
				</a>
			) : (
				body
			)}
		</li>
	);
}

export default ResultItem;
