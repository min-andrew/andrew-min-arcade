<script lang="ts">
	import { fade } from 'svelte/transition';
	import Tile from './Tile.svelte';

	import type { Board2048 } from '@min-andrew/arcade-core';

	interface Props {
		board: Board2048;
		showWin: boolean;
		isOver: boolean;
		onnewgame: () => void;
		onkeepplaying: () => void;
	}

	let { board, showWin, isOver, onnewgame, onkeepplaying }: Props = $props();

	const size = $derived(board.length);

	// Only filled cells become tiles. The key changes when a cell's value changes,
	// so changed tiles animate in while untouched tiles stay put.
	const tiles = $derived(
		board.flatMap((cells, row) =>
			cells
				.map((value, col) => ({ key: `${row}-${col}-${value}`, value, row, col }))
				.filter((tile) => tile.value !== 0)
		)
	);
</script>

<div class="board-frame">
	<div class="board" style:--size={size} role="img" aria-label="2048 board. {tiles.map((t) => t.value).join(', ')}.">
		{#each { length: size * size }, i (i)}
			<div
				class="empty-cell"
				style:grid-row={Math.floor(i / size) + 1}
				style:grid-column={(i % size) + 1}
			></div>
		{/each}

		{#each tiles as tile (tile.key)}
			<Tile value={tile.value} row={tile.row} col={tile.col} />
		{/each}
	</div>

	{#if isOver || showWin}
		<div class="board-message" transition:fade={{ duration: 200 }}>
			<p class="board-message-title">{isOver ? 'Game over' : 'You made 2048!'}</p>
			<div class="board-message-actions">
				{#if showWin}
					<button class="button" onclick={onkeepplaying}>Keep playing</button>
				{/if}
				<button class="button" class:button-quiet={showWin} onclick={onnewgame}>New game</button>
			</div>
		</div>
	{/if}
</div>

<style>
	.board-frame {
		position: relative;
		width: min(100%, 28rem);
	}

	.board {
		display: grid;
		grid-template-columns: repeat(var(--size), 1fr);
		grid-template-rows: repeat(var(--size), 1fr);
		gap: var(--space-sm);
		aspect-ratio: 1 / 1;
		padding: var(--space-sm);
		border-radius: var(--radius);
		background-color: var(--color-ink-muted);
	}

	.empty-cell {
		border-radius: var(--radius);
		background-color: var(--color-line);
	}

	.board-message {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: var(--space-md);
		border-radius: var(--radius);
		background-color: rgb(255 255 255 / 0.9);
	}

	.board-message-title {
		margin: 0;
		font-size: var(--text-xl);
		font-weight: 700;
	}

	.board-message-actions {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: var(--space-sm);
	}
</style>
