import { Explain } from './Explain';
export declare class Result {
    /** Unique identifier for this search result item. */
    quantity?: number;
    DocId: string;
    /** Calculated relevancy score. */
    Score: number;
    /**
     * Contains the fields for the search result item, as an object of string keys to an array
     * of string values. The keys correspond to the name of the field within the hawk dashboard,
     * and the value of the map is an array of strings for each of the values for that field.
     */
    Document?: {
        [field: string]: any[];
    };
    Explain?: Explain;
    IsPin: boolean;
    BestFragment: string;
    /**
     * Returns a single document value, by the given field name. If the field does not exist in
     * the document, or has no values, then `undefined` is returned instead.
     * @param field The field within the result document to retrieve the value of.
     */
    getDocumentValue(field: string): string | undefined;
    getHittedChildAttributeValue(field: string): string | undefined;
    constructor(init: Result);
}
