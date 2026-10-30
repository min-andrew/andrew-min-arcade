<script>
	import { cells, clues } from '#lib/crossword/puzzle.js';
	import CrosswordBoard from '#lib/crossword/CrosswordBoard.svelte';
	import ClueList from '#lib/crossword/ClueList.svelte';
</script>

<svelte:head>
	<title>Mini Crossword | Andrew's Arcade</title>
	<meta name="description" content="A 5 by 5 mini crossword." />
</svelte:head>

<h1>The Mini</h1>
<p class="prose">
	Click or tab into a square and type a letter. Tab moves to the next square. Stuck? The solution is
	below the clues.
</p>

<div class="puzzle-layout">
	<CrosswordBoard {cells} />

	<section class="clues" aria-labelledby="clues-heading">
		<h2 id="clues-heading">Clues</h2>
		<ClueList heading="Across" clues={clues.across} />
		<ClueList heading="Down" clues={clues.down} />
	</section>
</div>

<section aria-labelledby="solution-heading">
	<h2 id="solution-heading">Solution</h2>
	<details class="solution">
		<summary>Reveal the solution</summary>
		<div class="solution-content">
			<CrosswordBoard {cells} showAnswers />
			<ul class="answer-list">
				{#each clues.across as clue (clue.number)}
					<li>{clue.number} Across: {clue.answer}</li>
				{/each}
				{#each clues.down as clue (clue.number)}
					<li>{clue.number} Down: {clue.answer}</li>
				{/each}
			</ul>
		</div>
	</details>
</section>

<style>
	.puzzle-layout {
		display: flex;
		flex-wrap: wrap;
		align-items: flex-start;
		gap: var(--space-lg);
	}

	.clues {
		flex: 1 1 16rem;
	}

	.clues h2 {
		margin-top: 0;
	}

	.solution {
		border: 1px solid var(--color-line);
		border-radius: var(--radius);
	}

	.solution summary {
		min-height: var(--tap);
		padding: 0.6rem var(--space-md);
		font-weight: 700;
		color: var(--color-accent);
		cursor: pointer;
	}

	.solution summary:hover {
		background-color: var(--color-surface);
	}

	.solution[open] summary {
		border-bottom: 1px solid var(--color-line);
	}

	.solution-content {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-lg);
		padding: var(--space-md);
	}

	.answer-list {
		margin: 0;
		padding-left: var(--space-md);
	}
</style>
