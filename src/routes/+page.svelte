<script lang="ts">
	import { resolve } from '$app/paths';
	import GameCard from '#lib/components/GameCard.svelte';
</script>

<svelte:head>
	<title>Andrew's Arcade</title>
	<meta name="description" content="A small arcade of browser games built by Andrew." />
</svelte:head>

<section class="hero">
	<h1>Puzzles and games, built by hand.</h1>
	<p class="hero-text">
		This is my arcade: a small collection of browser games written from scratch. It starts with
		a mini crossword, 2048, Battleship, and live Liar's Dice.
	</p>
	<a class="button" href={resolve('/game')}>Play the mini crossword</a>
</section>

<section aria-labelledby="lineup-heading">
	<h2 id="lineup-heading">The lineup</h2>
	<ul class="lineup">
		<GameCard
			title="Mini crossword"
			description="A 5×5 grid with six clues."
			live
		/>
		<GameCard
			title="2048"
			description="Slide and merge tiles to reach 2048."
			live
		/>
		<GameCard title="Battleship" description="Find and sink your opponent's fleet." live />
		<GameCard title="Liar's Dice" description="Bluff your way through a table of three or more." live />
	</ul>
</section>

<style>
	.hero {
		padding: var(--space-lg) 0;
	}

	.hero-text {
		max-width: var(--measure);
		font-size: var(--text-lg);
		color: var(--color-ink-muted);
	}

	.lineup {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(min(100%, 18rem), 1fr));
		gap: var(--space-md);
		padding: 0;
		list-style: none;
	}
</style>
