<script>
	import CrosswordCell from './CrosswordCell.svelte';

	let { cells, showAnswers = false } = $props();
</script>

<!-- The solved copy is decorative; the answer list next to it is the accessible version -->
<div class="board" aria-hidden={showAnswers ? 'true' : undefined}>
	{#each cells as cell (cell.id)}
		<CrosswordCell {cell} showAnswer={showAnswers} />
	{/each}
</div>

<style>
	.board {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		gap: 2px;
		width: min(100%, 20rem);
		padding: 2px;
		background-color: var(--color-ink);
	}
</style>
