import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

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
function RangeSlider({ min, max, values, step, onChange, onValuesUpdated }: RangeSliderProps) {
	const { t } = useTranslation();
	const [current, setCurrent] = useState<number[]>(values);

	useEffect(() => {
		setCurrent(values);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [values[0], values[1]]);

	const span = max - min || 1;
	const lower = Math.min(current[0], current[1]);
	const upper = Math.max(current[0], current[1]);
	const sliderStep = step || (span <= 10 ? span / 100 : 1);

	function move(index: number, raw: string) {
		const value = Number(raw);
		const next = index === 0 ? [Math.min(value, upper), upper] : [lower, Math.max(value, lower)];
		setCurrent(next);
		if (onValuesUpdated) {
			onValuesUpdated({ values: next });
		}
	}

	function commit() {
		if (onChange && (current[0] !== values[0] || current[1] !== values[1])) {
			onChange({ values: [lower, upper] });
		}
	}

	const commitKeys = (event: React.KeyboardEvent) => {
		if (
			['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End', 'PageUp', 'PageDown'].includes(event.key)
		) {
			commit();
		}
	};

	return (
		<div className="hawk-range-slider">
			<div className="hawk-range-slider__track" />
			<div
				className="hawk-range-slider__progress"
				style={{ left: `${((lower - min) / span) * 100}%`, right: `${100 - ((upper - min) / span) * 100}%` }}
			/>
			{[lower, upper].map((value, index) => (
				<input
					key={index}
					type="range"
					className={'hawk-range-slider__input hawk-range-slider__input--' + (index === 0 ? 'min' : 'max')}
					min={min}
					max={max}
					step={sliderStep}
					value={value}
					aria-label={index === 0 ? t('Minimum') : t('Maximum')}
					onChange={(event) => move(index, event.currentTarget.value)}
					onPointerUp={commit}
					onTouchEnd={commit}
					onKeyUp={commitKeys}
				/>
			))}
		</div>
	);
}

export default RangeSlider;
