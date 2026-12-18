import React from 'react';
export interface SliderCalendarInputsProps {
    min: number;
    max: number;
    values: number[];
    onValueChange(minValue: number, maxValue: number): void;
}
declare function SliderCalendarInputs(sliderProps: SliderCalendarInputsProps): React.JSX.Element;
export default SliderCalendarInputs;
