export declare class Rule {
    RuleType: RuleType;
    Field: string;
    Condition: string;
    Value: string;
    Operator: RuleOperatorType;
    Rules: Rule[];
    Parent: Rule;
    constructor(init: Rule);
}
export declare enum RuleType {
    Group = 0,
    Eval = 1
}
export declare enum RuleOperatorType {
    All = 0,
    Any = 1,
    None = 2
}
