import { RequestType } from '../models/Search/Request';

/** The search types the Search API accepts in `RequestType`. */
export const REQUEST_TYPES: RequestType[] = ['DefaultSearch', 'ConceptSearch', 'UnifiedSearch', 'ImageSearch'];

/** A request type from the address, or undefined when it isn't one the Search API knows. */
export function toRequestType(value: string | undefined): RequestType | undefined {
	return REQUEST_TYPES.find((type) => type === value);
}

const IMAGE_KEY = 'hawksearch-image:';
const MAX_IMAGES = 5;

function storage(): Storage | undefined {
	try {
		return typeof window !== 'undefined' ? window.sessionStorage : undefined;
	} catch {
		// storage can be blocked (privacy settings): image searches then work, but not after a reload
		return undefined;
	}
}

/** A short id for an image, the same for the same image (FNV-1a hash of the data URL). */
function imageId(imageData: string): string {
	let hash = 0x811c9dc5;
	for (let i = 0; i < imageData.length; i++) {
		hash ^= imageData.charCodeAt(i);
		hash = Math.imul(hash, 0x01000193);
	}
	return (hash >>> 0).toString(36);
}

/**
 * Keeps an image for this browser tab (sessionStorage) and returns its id for the address (`image=<id>`), so Back
 * and reload can run the same image search again. The image itself never goes in the address. Only the last five
 * images are kept.
 */
export function rememberImage(imageData: string): string {
	const id = imageId(imageData);
	const store = storage();
	if (store) {
		try {
			const ids = (store.getItem(IMAGE_KEY + 'ids') || '').split(',').filter((x) => x && x !== id);
			ids.push(id);
			while (ids.length > MAX_IMAGES) {
				store.removeItem(IMAGE_KEY + ids.shift());
			}
			store.setItem(IMAGE_KEY + id, imageData);
			store.setItem(IMAGE_KEY + 'ids', ids.join(','));
		} catch {
			// storage full: the search still runs, only a reload loses the image
		}
	}
	return id;
}

/** The image kept by `rememberImage`, or undefined (another tab, or the tab was closed). */
export function recallImage(id: string | undefined): string | undefined {
	if (!id) {
		return undefined;
	}
	return storage()?.getItem(IMAGE_KEY + id) || undefined;
}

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
export async function imageToDataUrl(file: Blob, options: ImageOptions = {}): Promise<string> {
	const maxSize = options.maxSize || 1024;
	const quality = options.quality || 0.85;

	if (file.type && !file.type.startsWith('image/')) {
		throw new Error('Not an image: ' + file.type);
	}

	let source: CanvasImageSource;
	let width: number;
	let height: number;
	if (typeof createImageBitmap === 'function') {
		const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
		source = bitmap;
		width = bitmap.width;
		height = bitmap.height;
	} else {
		const img = await loadImage(file);
		source = img;
		width = img.naturalWidth;
		height = img.naturalHeight;
	}

	const scale = Math.min(1, maxSize / Math.max(width, height));
	const canvas = document.createElement('canvas');
	canvas.width = Math.max(1, Math.round(width * scale));
	canvas.height = Math.max(1, Math.round(height * scale));
	const context = canvas.getContext('2d');
	if (!context) {
		throw new Error('This browser cannot read images');
	}
	// transparent parts of a PNG would turn black in a JPEG
	context.fillStyle = '#fff';
	context.fillRect(0, 0, canvas.width, canvas.height);
	context.drawImage(source, 0, 0, canvas.width, canvas.height);
	if ('close' in source && typeof source.close === 'function') {
		source.close();
	}
	return canvas.toDataURL('image/jpeg', quality);
}

function loadImage(file: Blob): Promise<HTMLImageElement> {
	return new Promise((resolve, reject) => {
		const url = URL.createObjectURL(file);
		const img = new Image();
		img.onload = () => {
			URL.revokeObjectURL(url);
			resolve(img);
		};
		img.onerror = () => {
			URL.revokeObjectURL(url);
			reject(new Error('This image could not be read'));
		};
		img.src = url;
	});
}
