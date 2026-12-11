<script lang="ts">
	import type { LiarsView, PresenceMember } from '@min-andrew/arcade-core';

	interface Props {
		members: PresenceMember[];
		game: LiarsView | null;
		you: string;
	}

	let { members, game, you }: Props = $props();

	// Ticks once a second for the "leaves in 25s" countdown
	let now = $state(Date.now());
	$effect(() => {
		const timer = setInterval(() => (now = Date.now()), 1000);
		return () => clearInterval(timer);
	});

	const playerFor = (id: string) => game?.players.find((player) => player.id === id);

	const presenceText = ({ connected, leavesAt }: PresenceMember): string =>
		connected
			? 'Connected'
			: leavesAt
				? `Disconnected, leaves in ${Math.max(0, Math.floor((leavesAt - now) / 1000))}s`
				: 'Disconnected';

	function diceText(id: string): string {
		const player = playerFor(id);
		if (!player) return '';
		if (player.left) return 'Left the game';
		return player.diceCount === 0 ? 'Out' : `${player.diceCount} ${player.diceCount === 1 ? 'die' : 'dice'}`;
	}
</script>

<ul>
	{#each members as member (member.id)}
		<li class:turn={game?.turn === member.id}>
			<div class="row">
				<strong>{member.name}{member.id === you ? ' (you)' : ''}</strong>
				<span>{diceText(member.id)}</span>
			</div>
			<div class="row detail">
				<span class="presence" class:connected={member.connected}>{presenceText(member)}</span>
				{#if game?.turn === member.id}<span class="turn-tag">Bidding now</span>{/if}
			</div>
		</li>
	{/each}
</ul>

<style>
	ul {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		padding: 0;
		list-style: none;
	}

	li {
		padding: var(--space-sm) var(--space-md);
		border: 1px solid var(--color-line);
		border-radius: var(--radius);
	}

	.turn {
		border-color: var(--color-accent);
		background-color: var(--color-accent-soft);
	}

	.row {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0 var(--space-md);
	}

	strong {
		min-width: 0;
		overflow-wrap: anywhere;
	}

	.detail {
		font-size: var(--text-sm);
		color: var(--color-ink-muted);
	}

	/* A hollow dot when away, a filled one when connected */
	.presence::before {
		content: '';
		display: inline-block;
		width: 0.6rem;
		height: 0.6rem;
		margin-right: var(--space-xs);
		border: 2px solid currentColor;
		border-radius: 50%;
	}

	.connected::before {
		background-color: currentColor;
	}

	.turn-tag {
		font-weight: 700;
		color: var(--color-accent);
	}
</style>
