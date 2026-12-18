import React from 'react';
export interface SliderNumericInputsProps {
    min: number;
    max: number;
    values: number[];
    isCurrency: boolean;
    currencySymbol: string;
    decimalPrecision: number;
    onValueChange(minValue: number, maxValue: number): void;
}
/** Shows a number with the currency symbol and thousands separators (when it's a currency). */
export declare function formatNumber(value: string, isCurrency: boolean, currencySymbol: string, decimals: number): string;
/** Reads what was typed back into a plain number string ("$1,200.50" → "1200.50"). */
export declare function parseNumber(text: string): string;
declare function SliderNumericInputs(sliderProps: SliderNumericInputsProps): React.JSX.Element;
export default SliderNumericInputs;
