import { RequestType } from '../models/Search/Request';
/** The search types the Search API accepts in `RequestType`. */
export declare const REQUEST_TYPES: RequestType[];
/** A request type from the address, or undefined when it isn't one the Search API knows. */
export declare function toRequestType(value: string | undefined): RequestType | undefined;
/**
 * Keeps an image for this browser tab (sessionStorage) and returns its id for the address (`image=<id>`), so Back
 * and reload can run the same image search again. The image itself never goes in the address. Only the last five
 * images are kept.
 */
export declare function rememberImage(imageData: string): string;
/** The image kept by `rememberImage`, or undefined (another tab, or the tab was closed). */
export declare function recallImage(id: string | undefined): string | undefined;
export interface ImageOptions {
    /** The longest side in pixels. Default: 1024. */
    maxSize?: number;
    /** JPEG quality, 0 to 1. Default: 0.85. */
    quality?: number;
}
/**
 * Turns an image file (from a file input, drag and drop or the phone camera) into the `data:image/jpeg;base64,…`
 * string that `ImageData` takes. The image is shrunk to `maxSize` pixels on its longest side first: the Search API
 * refuses images over about 3 MB, and phone photos are bigger than that. The photo is turned the right way up.
 */
export declare function imageToDataUrl(file: Blob, options?: ImageOptions): Promise<string>;
