import React from 'react';
import { Value } from '../../../../models/Facets/Value';
import { Swatch } from '../../../../models/Facets';
export interface SwatchItemProps {
    swatchValue: Value;
    facetSwatch: Swatch;
    isNegated: boolean;
    isSelected: boolean;
    isColor: boolean;
    onSwatchSelected(facetValue: string, isNegated: boolean): void;
}
declare function SwatchItem(item: SwatchItemProps): React.JSX.Element;
export default SwatchItem;
