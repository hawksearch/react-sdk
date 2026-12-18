import { Request as SearchRequest, Response as SearchResponse } from '../models/Search';
import { Request as AutocompleteRequest, Response as AutocompleteResponse } from '../models/Autocomplete';
import { HawksearchConfig } from '../types/HawksearchConfig';
/** True for the error fetch throws when a request is cancelled with its AbortSignal. */
export declare function isAbortError(error: unknown): boolean;
/** Calls the HawkSearch Search API (search and autocomplete) with the browser's fetch. */
declare class HawkClient {
    private baseUrl;
    private searchUrl;
    private autocompleteUrl;
    constructor(config: HawksearchConfig);
    search(request: SearchRequest, signal?: AbortSignal): Promise<SearchResponse>;
    autocomplete(request: AutocompleteRequest, signal?: AbortSignal): Promise<AutocompleteResponse>;
    private post;
}
export default HawkClient;
