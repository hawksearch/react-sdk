import React from 'react';
import { ResultItemProps } from './ResultItem';
export interface ResultsProps {
    ResultItem?: React.ComponentType<ResultItemProps>;
}
declare function Results({ ResultItem }: ResultsProps): React.JSX.Element;
export default Results;
