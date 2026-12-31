import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import dts from 'vite-plugin-dts';
import banner from 'vite-plugin-banner';

const { version } = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

export default defineConfig({
	define: {
		__BOOTBOX_VERSION__: JSON.stringify(version)
	},
	plugins: [
		dts(), 
		banner(`/*! @preserve
 * bootbox.js
 * version: ${version}
 * author: Nick Payne <nick@kurai.co.uk>
 * license: MIT
 * http://bootboxjs.com/
 */`)
	],
	build: {
		lib: {
			entry: './src/bootbox.ts',
			name: 'bootbox',
			fileName: 'bootbox',
			formats: ['es', 'iife', 'umd']
		},
		rollupOptions: {
			external: ['bootstrap'],
			output: {
				globals: {
					bootstrap: 'bootstrap'
				}
			},
		},
		sourcemap: true
	},
	test: {
		environment: 'jsdom',
		globals: true,
		include: [
			'tests/**/*.test.ts'],
		forceRerunTriggers: ['./vite.config.ts'],
		coverage: {
			provider: 'v8',
			include: ['src/**/*.ts'],
			reporter: ['text', 'html', 'json-summary'],
			reportsDirectory: 'tests/coverage',
			thresholds: {
				statements: 95,
				branches: 90,
				functions: 95,
				lines: 95
			}
		}
	}
});