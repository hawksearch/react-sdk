import React from 'react';
export interface PlaceholderImageProps {
    /** Whether or not to display a spinner in the center of the placeholder. */
    showSpinner: boolean;
}
declare function PlaceholderImage({ showSpinner }: PlaceholderImageProps): React.JSX.Element;
export default PlaceholderImage;
