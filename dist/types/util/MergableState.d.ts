import { Dispatch } from 'react';
type SetStateAction<T> = Partial<T> | ((prevState: T) => Partial<T>);
export declare function useMergableState<T>(initialValue: T, typeConstructor: new (init: Partial<T>) => T): [T, Dispatch<SetStateAction<T>>];
export {};
