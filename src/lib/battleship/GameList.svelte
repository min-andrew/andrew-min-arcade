<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import type { BattleshipSummary, User } from '@min-andrew/arcade-core';
	import { playerName } from './labels.ts';

	interface Props {
		games: BattleshipSummary[];
		user: User | null;
		empty: string;
		joinable?: boolean;
	}

	let { games, user, empty, joinable = false }: Props = $props();

	let joining = $state(false);

	function statusText(game: BattleshipSummary): string {
		const player = (id: string | null) => game.players.find((p) => p.id === id);
		return game.status === 'waiting'
			? 'Waiting for a second player'
			: game.status === 'finished'
				? `${game.winner === user?.id ? 'You' : playerName(player(game.winner))} won`
				: game.turn === user?.id
					? 'Your turn'
					: `${playerName(player(game.turn))}'s turn`;
	}
</script>

{#if games.length === 0}
	<p>{empty}</p>
{:else}
	<ul class="game-list">
		{#each games as game (game.id)}
			<li class="game-row">
				<div>
					<a href={resolve('/games/battleship/[id]', { id: game.id })}>
						{playerName(game.players[0])} vs {playerName(game.players[1])}
					</a>
					<p class="game-status">{statusText(game)}</p>
				</div>
				{#if joinable}
					<form
						method="POST"
						action="?/join"
						use:enhance={() => {
							joining = true;
							return async ({ update }) => {
								await update();
								joining = false;
							};
						}}
					>
						<input type="hidden" name="id" value={game.id} />
						<button class="button" disabled={joining}>{joining ? 'Joining…' : 'Join'}</button>
					</form>
				{/if}
			</li>
		{/each}
	</ul>
{/if}

<style>
	.game-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		padding: 0;
		list-style: none;
	}

	.game-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-sm);
		padding: var(--space-sm) var(--space-md);
		border: 1px solid var(--color-line);
		border-radius: var(--radius);
	}

	.game-status {
		margin: 0;
		color: var(--color-ink-muted);
	}
</style>
