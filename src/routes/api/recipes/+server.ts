import { json } from '@sveltejs/kit';

type Recipe = {
	title: string;
	slug: string;
};

export const prerender = true;

const slugify = (path: string) => path.split('/').at(-1)?.replace('.md', '');

const getRecipes = () => {
	const paths = import.meta.glob('/src/markdown/recipes/*.md', { eager: true });
	const recipes = new Set<Recipe>();

	for (const path in paths) {
		const file = paths[path] as { metadata?: { title?: string } };
		const slug = slugify(path);

		if (!file || typeof file !== 'object' || !slug) continue;

		const title = file.metadata?.title;
		if (!title) continue;

		recipes.add({ title, slug });
	}

	return recipes;
};

export async function GET() {
	const recipes = getRecipes();
	return json([...recipes]);
}
