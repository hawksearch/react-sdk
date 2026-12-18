import React from 'react';
import { Result } from '../../../models/Search';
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
declare function ResultImage({ item, websiteUrl, itemTitleFieldName, imageUrlFieldName, imageUrl, imageTitle, onLoadCallBack, onClickImage, }: ResultImageProps): React.JSX.Element | null;
export default ResultImage;
