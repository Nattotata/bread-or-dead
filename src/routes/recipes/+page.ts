import type { PageLoad } from './$types';

type Recipe = {
	title: string;
	slug: string;
};

export const load: PageLoad = async ({ fetch }) => {
	const response = await fetch('/api/recipes');
	const recipes: Recipe[] = await response.json();
	return { recipes };
};
