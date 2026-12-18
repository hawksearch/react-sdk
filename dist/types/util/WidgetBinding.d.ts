/**
 * A method invoked at store updates that propagates the data between similar stores
 * Store matching is based on the unique identifier and the configuration index name
 */
export declare function updateBindedStores({ dataLayer, widgetId, store, actor, config }: {
    dataLayer: any;
    widgetId: any;
    store: any;
    actor: any;
    config: any;
}): void;
