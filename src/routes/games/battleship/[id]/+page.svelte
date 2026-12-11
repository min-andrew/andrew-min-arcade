<script lang="ts">
	import { isGameComplete } from '@min-andrew/arcade-core';
	import BattleBoard from '#lib/battleship/BattleBoard.svelte';
	import { coordinate, playerName } from '#lib/battleship/labels.ts';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	const game = $derived(data.game);
	// For a player, the API sends the players as [you, opponent]
	const [first, second] = $derived(game.players);
	const isPlayer = $derived(data.user?.id === first.id);
	const myTurn = $derived(isPlayer && game.status === 'active' && game.turn === first.id);
	const playerWithId = (id: string | null) => game.players.find((player) => player.id === id);

	const status = $derived(
		game.status === 'waiting'
			? 'Waiting for a second player to join.'
			: game.status === 'finished'
				? isPlayer
					? first.board && isGameComplete(first.board)
						? 'You lost. Your whole fleet was sunk.'
						: 'You won! Every enemy ship is sunk.'
					: `${playerName(playerWithId(game.winner))} won this game.`
				: myTurn
					? 'Your turn: pick a square on the enemy board.'
					: `${playerName(playerWithId(game.turn))}'s turn. Refresh to see their move.`
	);

	const shotMessage = $derived(
		form?.shot ? `${form.shot.result === 'hit' ? 'Hit' : 'Miss'} at ${coordinate(form.shot.x, form.shot.y)}.` : ''
	);
</script>

<svelte:head>
	<title>{playerName(first)} vs {playerName(second)} | Battleship</title>
</svelte:head>

<h1>{playerName(first)} vs {playerName(second)}</h1>

<p class="status" role="status">
	{status}
	{#if shotMessage}<strong>{shotMessage}</strong>{/if}
</p>

{#if form?.error}
	<p class="form-error" role="alert">{form.error}</p>
{/if}

<div class="boards">
	{#if isPlayer && second.board}
		<BattleBoard board={second.board} title="Enemy waters" canFire={myTurn} />
	{/if}
	{#if (isPlayer || game.status === 'finished') && first.board}
		<BattleBoard board={first.board} title={isPlayer ? 'Your fleet' : `${playerName(first)}'s fleet`} />
	{/if}
	{#if !isPlayer && game.status === 'finished' && second.board}
		<BattleBoard board={second.board} title="{playerName(second)}'s fleet" />
	{/if}
</div>

<style>
	.status {
		padding: var(--space-sm) var(--space-md);
		border-left: 4px solid var(--color-accent);
		background-color: var(--color-surface);
	}

	.status strong {
		display: block;
	}

	.boards {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-lg);
	}
</style>
