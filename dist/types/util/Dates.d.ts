/** A date as an <input type="datetime-local"> value (local time, YYYY-MM-DDTHH:mm); '' when it can't be read. */
export declare function toDateTimeLocal(value: string | number | Date | null | undefined): string;
/** A date as readable text in the given language, e.g. "Friday, December 18, 2026 at 9:30 AM". */
export declare function formatDateTime(value: string | number | Date | null | undefined, language?: string): string;
/** A date as a short readable date, e.g. "Dec 18, 2026". */
export declare function formatDate(value: string | number | Date | null | undefined, language?: string): string;
