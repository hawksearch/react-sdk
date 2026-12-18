import React from 'react';
import { HawksearchConfig } from '../types/HawksearchConfig';
export interface ConfigContextValue {
    /** Global configuration, with every default filled in. */
    config: HawksearchConfig;
}
export interface ConfigProviderProps {
    config: HawksearchConfig;
    children: React.ReactNode;
}
declare function ConfigProvider({ config, children }: ConfigProviderProps): React.JSX.Element;
export declare function useHawkConfig(): ConfigContextValue;
export default ConfigProvider;
