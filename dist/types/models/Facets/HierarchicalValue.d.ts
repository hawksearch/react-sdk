import { Value } from './Value';
export declare class HierarchicalValue extends Value {
    /** Set of pagination options */
    Children: HierarchicalValue[];
    Level: number;
    ValuePath: string;
    constructor(init: HierarchicalValue);
}
