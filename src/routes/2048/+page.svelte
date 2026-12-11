<script lang="ts">
	import type { Direction } from '@min-andrew/arcade-core';
	import { game } from '#lib/game2048/game.svelte.ts';
	import Board from '#lib/game2048/Board.svelte';
	import ScorePanel from '#lib/game2048/ScorePanel.svelte';
	import ArrowPad from '#lib/game2048/ArrowPad.svelte';

	const keyToDirection: Record<string, Direction> = {
		ArrowUp: 'up',
		ArrowDown: 'down',
		ArrowLeft: 'left',
		ArrowRight: 'right'
	};

	function handleKeydown(event: KeyboardEvent): void {
		const direction = keyToDirection[event.key];
		if (!direction || event.altKey || event.ctrlKey || event.metaKey) return;
		event.preventDefault(); // stop the arrow keys from scrolling the page
		game.move(direction);
	}
</script>

<svelte:head>
	<title>2048 | Andrew's Arcade</title>
	<meta name="description" content="Slide and merge tiles to reach 2048." />
</svelte:head>

<svelte:window onkeydown={handleKeydown} />

<h1>2048</h1>
<p class="prose">
	Use the arrow keys (or the on-screen arrows on a phone) to slide every tile. Two tiles with the same number merge into one. Reach 2048
	to win.
</p>

<div class="game">
	<ScorePanel score={game.score} bestScore={game.bestScore} onnewgame={() => game.newGame()} />

	<Board
		board={game.board}
		showWin={game.showWin}
		isOver={game.isOver}
		onnewgame={() => game.newGame()}
		onkeepplaying={() => game.continuePlaying()}
	/>

	<ArrowPad onmove={(direction) => game.move(direction)} />
</div>

<p class="visually-hidden" aria-live="polite">{game.announcement}</p>

<style>
	.game {
		display: flex;
		flex-direction: column;
		align-items: center;
	}

	@media (min-width: 48rem) {
		.game {
			align-items: flex-start;
		}
	}
</style>
