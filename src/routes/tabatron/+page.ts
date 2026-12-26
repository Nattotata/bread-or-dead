import type { PageLoad } from './$types';

// This page reads live data from a Google Apps Script endpoint, so keep it dynamic.
export const prerender = false;

const url =
	'https://script.google.com/macros/s/AKfycbzN6gKm0R5ZfVVzH5foWV3i7txXGVV5Udjfcj9WokWg-DrZ7y8Vg_iCTmaY5h-7yxyP/exec';

export const load: PageLoad = async ({ fetch }) => {
	try {
		const res = await fetch(url);
		if (!res.ok) throw new Error(`Google Apps Script responded with ${res.status}`);
		return { item: await res.json() };
	} catch (err) {
		console.error('Failed to load tabatron data:', err);
		return { item: null };
	}
};
