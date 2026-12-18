import React from 'react';
interface PagerProps {
    page: number;
    totalPages: number;
    onPageChange: (page: number) => void;
}
declare function Pager({ page, totalPages, onPageChange }: PagerProps): React.JSX.Element;
export default Pager;
