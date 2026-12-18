import { Request as SearchRequest, Response as SearchResponse } from '../models/Search';
import { Request as AutocompleteRequest, Response as AutocompleteResponse } from '../models/Autocomplete';
import { HawksearchConfig } from '../types/HawksearchConfig';

/** True for the error fetch throws when a request is cancelled with its AbortSignal. */
export function isAbortError(error: unknown): boolean {
	return (error as { name?: string } | null)?.name === 'AbortError';
}

/** Calls the HawkSearch Search API (search and autocomplete) with the browser's fetch. */
class HawkClient {
	private baseUrl: string;
	private searchUrl: string;
	private autocompleteUrl: string;

	constructor(config: HawksearchConfig) {
		this.baseUrl = config.apiUrl;
		this.searchUrl = config.searchUrl || '/api/v2/search';
		this.autocompleteUrl = config.autocompleteUrl || '/api/autocomplete';
	}

	public search(request: SearchRequest, signal?: AbortSignal): Promise<SearchResponse> {
		return this.post<SearchResponse>(this.searchUrl, request, signal);
	}

	public autocomplete(request: AutocompleteRequest, signal?: AbortSignal): Promise<AutocompleteResponse> {
		return this.post<AutocompleteResponse>(this.autocompleteUrl, request, signal);
	}

	private async post<T>(path: string, body: unknown, signal?: AbortSignal): Promise<T> {
		if (!this.baseUrl) {
			throw new Error(
				'HawkSearch: set apiUrl in the configuration, e.g. https://<engine>.searchapi-na.hawksearch.com'
			);
		}
		const response = await fetch(new URL(path, this.baseUrl).href, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(body),
			signal,
		});
		if (!response.ok) {
			throw new Error(`HawkSearch ${path} answered ${response.status} ${response.statusText}`);
		}
		return (await response.json()) as T;
	}
}

export default HawkClient;
