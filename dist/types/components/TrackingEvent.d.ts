export declare enum SuggestType {
    PopularSearches = 1,
    TopCategories = 2,
    TopProductMatches = 3,
    TopContentMatches = 4,
    TrendingProducts = 5
}
export declare enum SearchType {
    Initial = 1,
    Refinement = 2
}
declare class TrackingEvent {
    private static instance;
    private trackingURL;
    private clientGUID;
    private trackConfig;
    private language;
    /**
     * The Singleton's constructor should always be private to prevent direct
     * construction calls with the `new` operator.
     */
    private constructor();
    /**
     * The static method that controls the access to the singleton instance.
     *
     * This implementation let you subclass the Singleton class while keeping
     * just one instance of each subclass around.
     */
    static getInstance(url?: string): TrackingEvent;
    /**
     * Finally, any singleton should define some business logic, which can be
     * executed on its instance.
     */
    setTrackingURL(url: string): void;
    getTrackingURL(): string;
    setClientGUID(guid: string): void;
    getClientGUID(): string;
    /**
     * Sets the Tracking API address, Client GUID, event list and language in one call. With tracking turned off
     * (no `trackEventUrl`, or `enableTrackEvent: false`) nothing is sent.
     */
    configure(config: {
        trackEventUrl?: string;
        enableTrackEvent?: boolean;
        clientGuid: string;
        trackConfig?: string[];
        language?: string;
    }): void;
    getVisitorExpiry(): string;
    private getVisitExpiry;
    setLanguage(language: any): void;
    getLanguageParams(): {};
    createGuid(): string;
    setTrackConfig(value: any): void;
    getCookie(name: any): string | null;
    setCookie(name: any, value: any, expiry?: any): void;
    private writePageLoad;
    private writeSearchTracking;
    private writeClick;
    private writeBannerClick;
    private writeBannerImpression;
    private writeSale;
    private writeAdd2Cart;
    private writeAdd2CartMultiple;
    private writeRate;
    private writeRecommendationClick;
    private writeAutoCompleteClick;
    private writeAutoCompleteCategoryClick;
    private writeAutoCompleteItemClick;
    private mr;
    track(eventName: any, args: any): void;
    isEnabled(eventName: any): boolean;
}
declare const _default: TrackingEvent;
export default _default;
