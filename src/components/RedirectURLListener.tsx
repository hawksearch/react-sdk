import React, { useEffect, useState } from 'react';
import { useHawksearch } from './StoreProvider';

export interface RedirectAlertMessageProps {
	/** The redirect's address. */
	message: string;
	/** Call `setRedirect(true)` to go. */
	setRedirect: (type: boolean) => void;
}

export interface RedirectURLListenerProps {
	/** Your message. Without it, a link to the address is shown. */
	RedirectAlertMessage?: React.ComponentType<RedirectAlertMessageProps>;
}

function DefaultRedirectMessage({ message }: RedirectAlertMessageProps) {
	return (
		<p className="hawk-redirect">
			<a href={message}>{message}</a>
		</p>
	);
}

/**
 * Keyword redirects with your own message. Only needed with `followRedirects: false` in the configuration: by
 * default the SDK follows redirects set up in the Workbench by itself.
 */
function RedirectURLListener({ RedirectAlertMessage = DefaultRedirectMessage }: RedirectURLListenerProps) {
	const { store } = useHawksearch();
	const [redirectURL, setRedirectURL] = useState('');
	const [shouldRedirect, setRedirect] = useState(false);

	useEffect(() => {
		const location = store.searchResults && store.searchResults.Redirect && store.searchResults.Redirect.Location;
		setRedirectURL(location || '');
	}, [store.searchResults]);

	useEffect(() => {
		if (shouldRedirect && redirectURL) {
			window.location.assign(redirectURL);
		}
	}, [shouldRedirect, redirectURL]);

	if (!redirectURL) {
		return null;
	}
	return <RedirectAlertMessage message={redirectURL} setRedirect={setRedirect} />;
}

export default RedirectURLListener;
