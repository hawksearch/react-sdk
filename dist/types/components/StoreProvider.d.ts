import React from 'react';
import { SearchStore } from '../store/Store';
import { SearchActor } from '../store/HawkState';
import { Request } from '../models/Search';
export interface HawkContextValue {
    /** The store of data used throughout the application. */
    store: SearchStore;
    /**
     * An interface that allows actions to be performed on the store (such as executing searches,
     * changing pages, etc).
     */
    actor: SearchActor;
}
export interface HawkStoreProviderProps {
    /** The initial search to perform when initializing the search components. */
    initialSearch?: Partial<Request>;
    children: React.ReactNode;
    widgetId?: string;
}
/**
 * This component acts as the global store for the hawksearch application state. Only one instance of this component
 * should exist, and it should be the root level component.
 */
declare function StoreProvider({ initialSearch, children, widgetId }: HawkStoreProviderProps): React.JSX.Element;
/**
 * Retrieves the global hawk store for use within a component.
 */
export declare function useHawksearch(): HawkContextValue;
export default StoreProvider;
