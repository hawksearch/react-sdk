export declare class Selections {
    [field: string]: SelectionFacet;
    constructor(init: Selections);
}
export declare class SelectionFacet {
    /** Display name for facet. */
    Label: string;
    /** Will contain an entry for each selection made within the facet. */
    Items: SelectionFacetValue[];
    constructor(init: SelectionFacet);
}
export declare class SelectionFacetValue {
    /** Display label for facet value. */
    Label: string;
    /** Value for facet value. */
    Value: string;
    constructor(init: SelectionFacetValue);
}
