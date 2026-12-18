import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import pkg from './package.json' with { type: 'json' };

// Library build: one ES module (dist/index.js) and one stylesheet (dist/style.css).
// React and the runtime dependencies stay external: the site's bundler provides a single copy of each.
const external = [...Object.keys(pkg.peerDependencies), ...Object.keys(pkg.dependencies)];

export default defineConfig({
	plugins: [react()],
	css: {
		// the stylesheet still uses Sass @import and darken(); quiet until it moves to @use
		preprocessorOptions: { scss: { silenceDeprecations: ['import', 'color-functions', 'global-builtin'] } },
	},
	build: {
		lib: { entry: 'src/index.ts', formats: ['es'], fileName: () => 'index.js', cssFileName: 'style' },
		sourcemap: true,
		rolldownOptions: {
			external: (id) => external.some((dep) => id === dep || id.startsWith(dep + '/')),
		},
	},
	test: {
		globals: true,
		environment: 'jsdom',
		include: ['src/**/__tests__/*.{ts,tsx}'],
	},
});
