import React from 'react';
import { Result } from '../../../models/Search';
export interface ResultItemProps {
    item: Result;
}
/**
 * The default result card: image, title and (optionally) a description line, linked to the item's page.
 * Fields are found automatically (title/name/itemname, url/link, image/imageurl/thumbnail) or set with
 * `resultFields` in the configuration. Clicking it sends HawkSearch's click event.
 */
declare function ResultItem({ item }: ResultItemProps): React.JSX.Element;
export default ResultItem;
