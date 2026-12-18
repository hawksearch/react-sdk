import React from 'react';
export interface RangeSliderState {
    values: number[];
}
export interface RangeSliderProps {
    min: number;
    max: number;
    /** The selected [start, end]. */
    values: number[];
    step?: number;
    /** Called once a handle is released (mouse, touch or keyboard). */
    onChange?(state: RangeSliderState): void;
    /** Called while a handle moves. */
    onValuesUpdated?(state: RangeSliderState): void;
}
/**
 * A two-handle slider made from two native range inputs (keyboard and screen-reader friendly).
 * Replaces the rheostat package.
 */
declare function RangeSlider({ min, max, values, step, onChange, onValuesUpdated }: RangeSliderProps): React.JSX.Element;
export default RangeSlider;
