import React, { useContext, useMemo } from 'react';

import { HawksearchConfig } from '../types/HawksearchConfig';
import { withDefaults } from '../util/Config';

const ConfigContext = React.createContext({} as ConfigContextValue);

export interface ConfigContextValue {
	/** Global configuration, with every default filled in. */
	config: HawksearchConfig;
}

export interface ConfigProviderProps {
	config: HawksearchConfig;
	children: React.ReactNode;
}

function ConfigProvider({ config, children }: ConfigProviderProps) {
	const resolved = useMemo(() => withDefaults(config), [config]);
	return <ConfigContext.Provider value={{ config: resolved }}>{children}</ConfigContext.Provider>;
}

export function useHawkConfig() {
	const context = useContext(ConfigContext);

	if (!context.config) {
		throw new Error(
			'No HawksearchConfig is available, did you forget to wrap your components in a Hawksearch component?'
		);
	}

	return context;
}

export default ConfigProvider;
