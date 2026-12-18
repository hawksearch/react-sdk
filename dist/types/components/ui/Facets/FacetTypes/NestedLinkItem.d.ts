import React from 'react';
import { Value } from '../../../../models/Facets';
export interface NestedLinkItemProps {
    hierarchyValue: Value;
    isNegated: boolean;
    isSelected: boolean;
    onValueSelected(facetValue: Value, isNegated: boolean): void;
}
declare function NestedLinkItem(item: NestedLinkItemProps): React.JSX.Element;
export default NestedLinkItem;
