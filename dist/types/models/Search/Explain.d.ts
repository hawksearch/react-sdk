export declare class Explain {
    /** Unique identifier for this search result item. */
    TotalBoost: number;
    /** Calculated relevancy score. */
    Rules: Rules[];
    constructor(init: Explain);
}
export declare class Rules {
    Name: string;
    RuleId: number;
    Boost: number;
    Priority: number;
    IsTrigger: boolean;
    constructor(init: Rules);
}
