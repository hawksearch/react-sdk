// Small date helpers (replace moment.js).

function parse(value: string | number | Date | null | undefined): Date | null {
	if (value === null || value === undefined || value === '') {
		return null;
	}
	const date =
		value instanceof Date ? value : new Date(typeof value === 'string' ? value.replace(/\//g, '-') : value);
	return isNaN(date.getTime()) ? null : date;
}

const pad = (n: number) => String(n).padStart(2, '0');

/** A date as an <input type="datetime-local"> value (local time, YYYY-MM-DDTHH:mm); '' when it can't be read. */
export function toDateTimeLocal(value: string | number | Date | null | undefined): string {
	const date = parse(value);
	if (!date) {
		return '';
	}
	return (
		`${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
		`T${pad(date.getHours())}:${pad(date.getMinutes())}`
	);
}

/** A date as readable text in the given language, e.g. "Friday, December 18, 2026 at 9:30 AM". */
export function formatDateTime(value: string | number | Date | null | undefined, language?: string): string {
	const date = parse(value);
	if (!date) {
		return typeof value === 'string' ? value : '';
	}
	try {
		return new Intl.DateTimeFormat(language || undefined, { dateStyle: 'full', timeStyle: 'short' }).format(date);
	} catch {
		return date.toLocaleString();
	}
}

/** A date as a short readable date, e.g. "Dec 18, 2026". */
export function formatDate(value: string | number | Date | null | undefined, language?: string): string {
	const date = parse(value);
	if (!date) {
		return typeof value === 'string' ? value : '';
	}
	try {
		return new Intl.DateTimeFormat(language || undefined, { dateStyle: 'medium' }).format(date);
	} catch {
		return date.toLocaleDateString();
	}
}
