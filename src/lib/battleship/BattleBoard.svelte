<script lang="ts">
	import { enhance } from '$app/forms';
	import { BOARD_SIZE, isValidShot, type BattleshipBoard, type Cell } from '@min-andrew/arcade-core';
	import CellIcon from './CellIcon.svelte';
	import { coordinate } from './labels.ts';
	import type { CellKind } from './CellIcon.svelte';

	interface Props {
		board: BattleshipBoard;
		title: string;
		canFire?: boolean;
	}

	let { board, title, canFire = false }: Props = $props();

	let firing = $state(false);

	const sunk = $derived(new Set(board.ships.filter((ship) => ship.sunk).map((ship) => ship.name)));

	const kindOf = (cell: Cell): CellKind =>
		cell.ship && sunk.has(cell.ship) ? 'sunk' : cell.shot ? cell.shot : cell.ship ? 'ship' : 'water';

	const cells = $derived(
		board.cells.map((cell, index) => {
			const x = index % BOARD_SIZE;
			const y = Math.floor(index / BOARD_SIZE);
			return { x, y, name: coordinate(x, y), kind: kindOf(cell), target: canFire && isValidShot(board, x, y) };
		})
	);
</script>

<section class="board-section">
	<h2>{title}</h2>

	<form
		method="POST"
		action="?/shoot"
		use:enhance={() => {
			firing = true;
			return async ({ update }) => {
				await update();
				firing = false;
			};
		}}
	>
		<div class="board" aria-busy={firing}>
			{#each cells as cell (cell.name)}
				{#if cell.target}
					<button
						class="cell cell-target"
						name="cell"
						value="{cell.x},{cell.y}"
						aria-label="Fire at {cell.name}"
						disabled={firing}
					></button>
				{:else}
					<span class="cell" role="img" aria-label="{cell.name}, {cell.kind}">
						<CellIcon kind={cell.kind} />
					</span>
				{/if}
			{/each}
		</div>
	</form>
</section>

<style>
	.board-section {
		flex: 1 1 18rem;
		max-width: 28rem;
	}

	h2 {
		margin-top: 0;
		font-size: var(--text-lg);
	}

	.board {
		display: grid;
		grid-template-columns: repeat(10, 1fr);
		gap: 2px;
	}

	.cell {
		aspect-ratio: 1 / 1;
		padding: 2px;
		border: 0;
		border-radius: 2px;
		background-color: var(--color-accent-soft);
	}

	.cell-target {
		cursor: crosshair;
	}

	.cell-target:hover,
	.cell-target:focus-visible {
		outline: 3px solid var(--color-accent);
		outline-offset: 1px;
	}
</style>
