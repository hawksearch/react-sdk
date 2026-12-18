export declare class Sorting {
    /** The sorting items. */
    Items: SortingItem[];
    constructor(init: Sorting);
}
export declare class SortingItem {
    /** Name of the sorting option. This is the label to display to users. */
    Label: string;
    /**
     * The value to be used to specify the sort order once user selects it. This value is passed in the @see Request.SortBy
     * field in the @see Request object.
     */
    Value: string;
    /** Indicates if this sorting option was configured to be the default. */
    IsDefault: boolean;
    /** Indicates if this sorting option is currently being used for the current result set. */
    Selected: boolean;
    constructor(init: SortingItem);
}
