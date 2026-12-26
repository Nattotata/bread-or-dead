// analytics
import { dev } from '$app/environment';
import { inject } from '@vercel/analytics';

inject({ mode: dev ? 'development' : 'production' });

// Everything is static content; only the tabatron page opts out (see tabatron/+page.ts).
export const prerender = true;

interface UrlProps {
	pathname: string;
}

export const load = async ({ url }: { url: UrlProps }) => {
	return {
		url: url.pathname
	};
};
