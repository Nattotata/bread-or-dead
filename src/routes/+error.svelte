<script lang="ts">
	// Important: do NOT import `$app/stores` here.
	// @sveltejs/kit 2.70 with Svelte 4 crashes during SSR error rendering because
	// its client state module contains uncompiled runes (`$state`).
</script>

<article>
	<hgroup>
		<h1 class="h1">Oops</h1>
	</hgroup>
	<p>This page doesn't exist, or something went wrong.</p>
	<p><a href="/">Go back home</a></p>
</article>
