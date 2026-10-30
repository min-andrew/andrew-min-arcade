<script>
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
		This is my arcade: a small collection of browser games written from scratch. Try the mini
		crossword or a round of 2048.
	</p>
	<a class="button" href={resolve('/2048')}>Play 2048</a>
</section>

<section aria-labelledby="lineup-heading">
	<h2 id="lineup-heading">The lineup</h2>
	<ul class="lineup">
		<GameCard
			title="Mini crossword"
			description="A 5×5 grid with six clues."
			href={resolve('/game')}
		/>
		<GameCard
			title="2048"
			description="Slide and merge tiles to reach 2048."
			href={resolve('/2048')}
		/>
		<GameCard title="Battleship" description="Find and sink your opponent's fleet." />
		<GameCard title="Liar's Dice" description="Bluff your way through a table of three or more." />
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
