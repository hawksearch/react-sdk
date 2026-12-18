import React from 'react';
import { ResultItemProps } from './ResultItem';
export interface ResultsListingProps {
    ResultItem?: React.ComponentType<ResultItemProps>;
}
declare function ResultListing({ ResultItem }: ResultsListingProps): React.JSX.Element;
export default ResultListing;
