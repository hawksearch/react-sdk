export declare class Pagination {
    /** Number of total items in the result set. */
    NofResults: number;
    /** The page number returned. */
    CurrentPage: number;
    /** The number of items returned for the page. */
    MaxPerPage: number;
    /** The total number of pages for the result set - with the current @see MaxPerPage. */
    NofPages: number;
    /** Set of pagination options */
    Items: PaginationItem[];
    constructor(init: Pagination);
}
export declare class PaginationItem {
    /** Display label for user's pagination option (i.e. 24 per page). */
    Label: string;
    /** The maximum number of items that will be returned per page when this option is selected. */
    PageSize: number;
    /** Indicates if this is the option selected. Only one pagination item will have this set to `true`. */
    Selected: boolean;
    /** Indicates if this is the default option. Only one pagination item will have this set to `true`. */
    Default: boolean;
    constructor(init: PaginationItem);
}
