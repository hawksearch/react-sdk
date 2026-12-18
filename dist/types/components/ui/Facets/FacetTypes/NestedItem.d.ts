import React from 'react';
import { Value } from '../../../../models/Facets';
export interface NestedItemProps {
    hierarchyValue: Value;
    isNegated: boolean;
    isSelected: boolean;
    onValueSelected(facetValue: Value, isNegated: boolean): void;
}
declare function NestedItem(item: NestedItemProps): React.JSX.Element;
export default NestedItem;
