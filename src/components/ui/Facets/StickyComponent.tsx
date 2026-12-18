import React from 'react';

/**
 * Keeps the child with className "header" pinned to the top of the screen on phones while the rest scrolls
 * (CSS position: sticky; see .hawk-sticky in the stylesheet). On wider screens it renders the children as they are.
 */
function StickyComponent({ children }: { children: React.ReactElement | React.ReactElement[] }) {
	const items = React.Children.toArray(children) as React.ReactElement<{ className?: string }>[];
	const header = items.filter((child) => child.props && child.props.className === 'header');
	const body = items.filter((child) => !child.props || child.props.className !== 'header');
	return (
		<div className="hawk-sticky">
			{header.length > 0 && <header className="hawk-sticky__header hawk-facet-rail">{header}</header>}
			{body}
		</div>
	);
}

export default StickyComponent;
