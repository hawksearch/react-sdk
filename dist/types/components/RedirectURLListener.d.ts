import React from 'react';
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
/**
 * Keyword redirects with your own message. Only needed with `followRedirects: false` in the configuration: by
 * default the SDK follows redirects set up in the Workbench by itself.
 */
declare function RedirectURLListener({ RedirectAlertMessage }: RedirectURLListenerProps): React.JSX.Element | null;
export default RedirectURLListener;
