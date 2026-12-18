import React from 'react';
interface SizeItemProps {
    size: {
        Value: string;
        Label: string;
        Selected: boolean;
    };
    isNegated: boolean;
    onSwatchSelected: (a: string, b: boolean) => void;
}
declare const SizeItem: React.MemoExoticComponent<({ size, onSwatchSelected, isNegated }: SizeItemProps) => React.JSX.Element>;
export default SizeItem;
