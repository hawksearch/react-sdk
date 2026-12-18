/** An object that contains the data related to the client making search or autosuggest requests. */
export declare class ClientData {
    /** Unique identifier used for tracking visitors. */
    VisitorId: string;
    VisitId: string;
    /** Custom information used for evaluating Visitor Targets. */
    Custom?: string | object;
    /** Client IP used for evaluating Visitor Targets. */
    HttpTrueClientIp?: string;
    /** Browser user agent used for evaluating Visitor Targets. */
    UserAgent?: string;
    PreviewBuckets?: number[];
    /**
     * The source used for evaluating Visitor Targets. This was previously called 'hawksource' and can
     * be used to track the source the user came from (i.e. email, instagram, etc).
     */
    Source?: string;
}
