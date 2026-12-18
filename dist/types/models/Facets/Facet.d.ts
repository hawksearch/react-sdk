import { Value } from './Value';
import { Swatch } from './Swatch';
import { Range } from './Range';
import { FacetType } from './FacetType';
export declare class Facet {
    /** Unique identifier of the facet. */
    FacetId: number;
    /** Display name of the facet. */
    Name: string;
    /** The name of the field that is linked to this facet. */
    Field: string;
    FieldType: 'string' | 'range' | 'numeric' | 'search' | 'tab';
    FacetType: FacetType;
    DisplayType: 'default' | 'scrolling' | 'truncating';
    /** Indicates the maximum number of facet values that are returned. */
    MaxCount: number;
    /** Indicates the minimum number of results each facet value needs to have in order to be returned. */
    MinHitCount: number;
    /**
     * If this is set, it is to be used as the facet name if passed in the `FacetSelections`. If not set,
     * the value of the Field object would be used. (This is only applicable when a slider and range
     * facets are both configured for the same field.)
     */
    ParamName?: string;
    /**
     * Indicates the sorting logic that is used for this facet’s values. The possible values for this
     * are the parameters for sorting set options that are configured in "Workbench > Data Configuration
     * > Sorting/Pagination".
     */
    SortBy: string;
    /** Indicates if the user should be able to apply more than one filter value from this facet. */
    ExpandSelection: boolean;
    /** Indicates if facet values are numeric. */
    IsNumeric: boolean;
    /** Indicates if facet values are currency (and should be displayed appropriately). */
    IsCurrency: boolean;
    /** Indicates currency symbol in case of currency type facets */
    CurrencySymbol: string;
    /** Indicates if the facet can be collapsed and expanded by the user. */
    IsCollapsible: boolean;
    /** If @see IsCollapsible is `true`, this indicates if the facet should initially be collapsed or expanded. */
    IsCollapsedDefault: boolean;
    /** Indicates if the facet is set to be visible. */
    IsVisible: boolean;
    /** Indicates if the facet count set to be visible. */
    ShowItemsCount: boolean;
    /**
     * Indicates if search is enabled for this facet. If it is enabled, a search box should be available for
     * users to filter the facet values by typing in the search box.
     */
    IsSearch: boolean;
    /**
     * If facet display type is Scrolling, this value is the height in pixels for the window inside scroll box.
     * Only to be used if @see DisplayType is `"scrolling"`.
     */
    ScrollHeight: number;
    /**
     * If the number of facet values exceeds this number and @see DisplayType is `"scrolling"`, then the facet
     * should be displayed as scrolling list; if not, display as `"default"`.
     */
    ScrollThreshold: number;
    /**
     * If the number of facet values exceeds this number and @see DisplayType is `"truncate"`, then the facet
     * should be displayed as truncated list; if not, display as `"default"`.
     */
    TruncateThreshold: number;
    /**
     * To be used if @see IsSearch is `true`. The number of facet values must be this number or higher for the
     * facet search box to display.
     */
    SearchThreshold: number;
    /** Text to display when user hovers over a help icon. */
    Tooltip?: string;
    /**
     * If `false`, indicates that sometimes this facet will not be returned. The conditions that trigger its
     * display are maintained in the Workbench.
     */
    AlwaysVisible: boolean;
    /**
     * The display order of the facet in the facet list.
     */
    SortOrder: number;
    /** This is maximum number of values that could be returned for the facet. */
    NofVisible: number;
    /** Will be included if @see FacetType is `"swatch"`. */
    SwatchData: Swatch[];
    /** Indicates type of facet range display. */
    FacetRangeDisplayType: number;
    /** Indicates if setting in Workbench is set to On or Off. */
    PreloadChildren: boolean;
    /**
     * To be used if @see FacetType is `"slider"`. If @see ShowSliderInputs is `true`, input boxes should be
     * available for user to enter values.
     */
    ShowSliderInputs: boolean;
    /** Always present, but will only be populated if the facet is numeric and not a slider. */
    Ranges: Range[];
    /** The values for this facet. */
    Values: Value[];
    DataType?: string;
    /** Whether or not the facet should be rendered as truncated. */
    get shouldTruncate(): boolean;
    /** Whether or not the facet should have a quick lookup search input. */
    get shouldSearch(): boolean;
    /**
     * Returns the name of the key when using this facet for a selection. This will take into consideration
     * @see ParamName and @see Field in determining which value should be returned.
     */
    get selectionField(): string;
    constructor(init: Facet);
}
