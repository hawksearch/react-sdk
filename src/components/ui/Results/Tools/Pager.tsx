import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { LeftChevronSVG, RightChevronSVG } from '../../../svg';

interface PagerProps {
	page: number;
	totalPages: number;

	onPageChange: (page: number) => void;
}

function Pager({ page, totalPages, onPageChange }: PagerProps) {
	const [inputValue, setInputValue] = useState<string | undefined>(undefined);
	const [hasError, setHasError] = useState(false);
	const { t } = useTranslation();

	function goToPreviousPage() {
		goToPage(page - 1);
	}

	function goToNextPage() {
		goToPage(page + 1);
	}

	function goToPage(pageNo: number) {
		if (isNaN(pageNo)) {
			// not a valid number
			doInputError();
			return;
		}

		if (pageNo < 1) {
			// can't go beyond the first page
			doInputError();
			return;
		}

		if (pageNo > totalPages) {
			// can't go beyond the last page
			doInputError();
			return;
		}

		// once we've determined that we *do* want to do this page change, clear the user's input
		// because the input should be driven by props again
		setInputValue(undefined);

		// inform the consumer that we've changed pages
		onPageChange(pageNo);
	}

	/**
	 * Returns the input value for the pager input control. If the user has typed in a value into the input then
	 * that value will be returned; otherwise, the page value passed in via props will be returned.
	 */
	function getInputValue() {
		if (inputValue !== undefined) {
			// if the user typed an input, that's the page value for the control
			return inputValue || '';
		}

		// otherwise, fall back to what's passed in through props
		return page;
	}

	function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
		// page numbers are whole and positive: block signs, decimals and exponents
		if (['+', '-', '.', 'e', 'E'].includes(event.key)) {
			event.preventDefault();
			return;
		}
		if (event.key === 'Enter') {
			goToPage(parseInt(event.currentTarget.value, 10));
		}
	}

	function onBlur(event: React.FocusEvent<HTMLInputElement>) {
		if (Number(event.currentTarget.value) !== page) {
			const wantedPageNo = parseInt(event.currentTarget.value, 10);
			goToPage(wantedPageNo);
		}
	}

	function doInputError() {
		setHasError(true);

		// in 500ms, clear the error animation
		setTimeout(() => {
			setHasError(false);
		}, 500);
	}

	function onChange(event: React.ChangeEvent<HTMLInputElement>) {
		setInputValue(event.currentTarget.value);
	}

	return (
		<div className="hawk-pagination__controls">
			<button type="button" className="hawk-pagination__item" onClick={goToPreviousPage}>
				<LeftChevronSVG class="hawk-pagination__left" />
				<span className="visually-hidden">{t('Previous page')}</span>
			</button>
			<input
				type="number"
				value={getInputValue()}
				onChange={onChange}
				onKeyDown={onKeyDown}
				onBlur={onBlur}
				min="1"
				max={totalPages}
				aria-label={t('Page {{page}} of {{total}}', { page: getInputValue(), total: totalPages })}
				className={hasError ? 'hawk-pagination__input error' : 'hawk-pagination__input'}
			/>
			<span className="hawk-pagination__total-text">&nbsp; of {totalPages}</span>
			<button type="button" className="hawk-pagination__item" onClick={goToNextPage}>
				<RightChevronSVG class="hawk-pagination__right" />
				<span className="visually-hidden">{t('Next page')}</span>
			</button>
		</div>
	);
}

export default Pager;
