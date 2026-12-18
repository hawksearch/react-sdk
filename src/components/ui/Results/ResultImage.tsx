import React, { useState } from 'react';

import PlaceholderImage from './PlaceholderImage';
import { Result } from '../../../models/Search';
import { useHawkConfig } from '../../ConfigProvider';
import { absoluteUrl, decodeEntities, firstValue, resultField } from '../../../util/ResultFields';

export interface ResultImageProps {
	item: Result;
	/** Put in front of a relative image address. Default: `websiteUrl` from the configuration. */
	websiteUrl?: string;
	imageTitle?: string;
	imageUrl?: string;
	itemTitleFieldName?: string;
	imageUrlFieldName?: string;
	onLoadCallBack?: () => void;
	onClickImage?: (e: React.MouseEvent) => void;
}

function ResultImage({
	item,
	websiteUrl,
	itemTitleFieldName,
	imageUrlFieldName,
	imageUrl,
	imageTitle,
	onLoadCallBack,
	onClickImage,
}: ResultImageProps) {
	const { config } = useHawkConfig();
	const [state, setState] = useState<'loading' | 'loaded' | 'failed'>('loading');

	const address = absoluteUrl(
		imageUrl || (imageUrlFieldName ? firstValue(item, imageUrlFieldName) : resultField(item, 'image', config)),
		websiteUrl || config.websiteUrl
	);
	if (!address) {
		return null;
	}

	const title =
		imageTitle ||
		decodeEntities(itemTitleFieldName ? firstValue(item, itemTitleFieldName) : resultField(item, 'title', config));

	return (
		<div className="hawk-results__item-image" {...(onClickImage && { onClick: (e) => onClickImage(e) })}>
			{state !== 'failed' && (
				<div style={state === 'loaded' ? {} : { overflow: 'hidden', width: '0px', height: '0px' }}>
					<img
						onLoad={() => {
							if (onLoadCallBack) {
								onLoadCallBack();
							}
							setState('loaded');
						}}
						onError={() => setState('failed')}
						src={address}
						alt={title || ''}
					/>
				</div>
			)}

			{state !== 'loaded' ? (
				// a grey box while the image loads (with a spinner), or in its place when it can't be loaded
				<PlaceholderImage showSpinner={state === 'loading'} />
			) : null}
		</div>
	);
}

export default ResultImage;
