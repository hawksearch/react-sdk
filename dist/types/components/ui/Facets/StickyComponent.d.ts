import React from 'react';
/**
 * Keeps the child with className "header" pinned to the top of the screen on phones while the rest scrolls
 * (CSS position: sticky; see .hawk-sticky in the stylesheet). On wider screens it renders the children as they are.
 */
declare function StickyComponent({ children }: {
    children: React.ReactElement | React.ReactElement[];
}): React.JSX.Element;
export default StickyComponent;
