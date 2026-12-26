import adapter from '@sveltejs/adapter-vercel';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';

const MdsvexOptions = {
	extensions: ['.md', '.mdx']
};

/** @type {import('@sveltejs/kit').Config} */
const config = {
	extensions: ['.svelte', '.md', '.svx'],
	// Consult https://kit.svelte.dev/docs/integrations#preprocessors
	// for more information about preprocessors
	preprocess: [vitePreprocess(), mdsvex(MdsvexOptions)],

	vitePlugin: {
		inspector: true
	},
	kit: {
		// See https://svelte.dev/docs/kit/adapter-vercel for adapter options.
		adapter: adapter()
	}
};
export default config;
