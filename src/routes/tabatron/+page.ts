import type { PageLoad } from './$types';

// default stuff from Postman
// probably not needed
const params = {
	Accept: '*/*',
	'Accept-Encoding': 'gzip, deflate, br',
	Connection: 'keep-alive'
};
const url =
	'https://script.google.com/macros/s/AKfycbzN6gKm0R5ZfVVzH5foWV3i7txXGVV5Udjfcj9WokWg-DrZ7y8Vg_iCTmaY5h-7yxyP/exec';
export const load: PageLoad = async ({ fetch, params }) => {
	const res = await fetch(url);
	const item = await res.json();
	return { item };
};
