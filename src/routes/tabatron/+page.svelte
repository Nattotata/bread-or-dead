<script lang="ts">
	import { Stepper, Step } from '@skeletonlabs/skeleton';

	import { ListBox, ListBoxItem } from '@skeletonlabs/skeleton';
	import { RadioGroup, RadioItem } from '@skeletonlabs/skeleton';
	import type { Tag, Exercise, Round } from './types.ts';

	export let data;

	let valueSingle: string = 'books';
	let value: number = 0;
	// console.debug("This is what we're getting from the Google sheet:", data);

	const createRegime = () => {
		const warmup = exercises.filter((exercise) => exercise.step === 'cardio');
		const kloubniRotace = exercises.filter((exercise) => exercise.step === 'stretch');
		const hssALopatky = exercises.filter((exercise) => exercise.step === 'hss_a_lopatky');
		const nadstavba = exercises.filter((exercise) => exercise.step === 'nadstavba');
		const cooldown = exercises.filter((exercise) => exercise.step === 'cooldown');

		const selectRandomExercise = (array: Exercise[]) => {
			return array[Math.floor(Math.random() * array.length)];
		};

		const regime = new Set<Exercise>();
		regime.add(selectRandomExercise(warmup));
		regime.add(selectRandomExercise(kloubniRotace));
		regime.add(selectRandomExercise(hssALopatky));
		regime.add(selectRandomExercise(hssALopatky));
		regime.add(selectRandomExercise(hssALopatky));
		regime.add(selectRandomExercise(nadstavba));
		regime.add(selectRandomExercise(nadstavba));
		regime.add(selectRandomExercise(nadstavba));
		regime.add(selectRandomExercise(cooldown));
		console.info(regime);
		return Array.from(regime);
	};
	// let regime = createRegime();
	const updateRegime = () => {
		// regime = createRegime();
	};
</script>

<button class="btn btn-primary" on:click={() => console.info('hi')}>Vytvořit trénink</button>

<select class="select" style="width: 50vw" size="5" value="1">
	<option value="1">Option 1</option>
	<option value="2">Option 2</option>
	<option value="3">Option 3</option>
	<option value="4">Option 4</option>
	<option value="5">Option 5</option>
</select>

<RadioGroup rounded="rounded-container-token" flexDirection="flex-col">
	<RadioItem bind:group={value} name="justify" value={0}>(label)</RadioItem>
	<RadioItem disabled bind:group={value} name="justify" value={1}>(label)</RadioItem>
	<RadioItem bind:group={value} title="foo" name="justify" value={2}>(label)</RadioItem>
</RadioGroup>

<ListBox>
	<ListBoxItem bind:group={valueSingle} name="medium" value="books">Books</ListBoxItem>
	<ListBoxItem bind:group={valueSingle} name="medium" value="movies">Movies</ListBoxItem>
	<ListBoxItem bind:group={valueSingle} name="medium" value="tv">TV</ListBoxItem>
</ListBox>
