import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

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
export function formatNumber(value: string, isCurrency: boolean, currencySymbol: string, decimals: number) {
	if (value === '' || isNaN(Number(value))) {
		return value;
	}
	if (!isCurrency) {
		return String(Number(Number(value).toFixed(decimals)));
	}
	const number = Number(value);
	// whole amounts without decimals ($950), others with two ($1.50)
	const fraction = Number.isInteger(number) ? 0 : Math.min(2, decimals);
	const text = number.toLocaleString('en-US', {
		minimumFractionDigits: fraction,
		maximumFractionDigits: Math.max(fraction, decimals),
	});
	return (currencySymbol || '') + text;
}

/** Reads what was typed back into a plain number string ("$1,200.50" → "1200.50"). */
export function parseNumber(text: string) {
	return text.replace(/[^0-9.\-]/g, '');
}

function NumericInput({
	value,
	label,
	className,
	props,
	onCommit,
}: {
	value: string;
	label: string;
	className: string;
	props: SliderNumericInputsProps;
	onCommit(value: string): void;
}) {
	const [text, setText] = useState(value);
	const [focused, setFocused] = useState(false);

	useEffect(() => {
		if (!focused) {
			setText(value);
		}
	}, [value, focused]);

	return (
		<input
			type="text"
			inputMode="decimal"
			className={className}
			aria-label={label}
			value={focused ? text : formatNumber(text, props.isCurrency, props.currencySymbol, props.decimalPrecision)}
			onFocus={() => setFocused(true)}
			onChange={(event) => setText(parseNumber(event.currentTarget.value))}
			onBlur={() => {
				setFocused(false);
				onCommit(text);
			}}
			onKeyDown={(event) => {
				if (event.key === 'Enter') {
					onCommit(text);
				}
			}}
		/>
	);
}

function SliderNumericInputs(sliderProps: SliderNumericInputsProps) {
	const { t } = useTranslation();
	const [minValue, maxValue] = sliderProps.values.map((v) => String(v));

	function commit(nextMin: string, nextMax: string) {
		const low = Number(nextMin);
		const high = Number(nextMax);
		if (nextMin === '' || nextMax === '' || isNaN(low) || isNaN(high)) {
			return;
		}
		if (low !== sliderProps.values[0] || high !== sliderProps.values[1]) {
			sliderProps.onValueChange(low, high);
		}
	}

	return (
		<div className="hawk-sliderNumeric">
			<NumericInput
				value={minValue}
				label={t('min range')}
				className="hawk-numericInput numeric-from"
				props={sliderProps}
				onCommit={(value) => commit(value, maxValue)}
			/>
			<NumericInput
				value={maxValue}
				label={t('max range')}
				className="hawk-numericInput numeric-to"
				props={sliderProps}
				onCommit={(value) => commit(minValue, value)}
			/>
		</div>
	);
}

export default SliderNumericInputs;
