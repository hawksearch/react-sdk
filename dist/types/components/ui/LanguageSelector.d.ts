import React from 'react';
interface LanguageSelectorProps {
    title: string;
    facetName?: string;
    languages: Array<{
        value: string;
        label: string;
    }>;
}
declare function LanguageSelector({ title, languages, facetName }: LanguageSelectorProps): React.JSX.Element;
export default LanguageSelector;
