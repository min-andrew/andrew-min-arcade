<script lang="ts">
	import CrosswordCell from './CrosswordCell.svelte';

	import type { CrosswordCell as Cell } from './puzzle.ts';

	let { cells }: { cells: Cell[] } = $props();
</script>

<div class="board">
	{#each cells as cell (cell.id)}
		<CrosswordCell {cell} />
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
