<script lang="ts">
	import { resolve } from '$app/paths';
	import { MAX_PLAYERS, type RoomSummary } from '@min-andrew/arcade-core';

	interface Props {
		rooms: RoomSummary[];
		empty: string;
		joinable?: boolean;
	}

	let { rooms, empty, joinable = false }: Props = $props();
</script>

{#if rooms.length === 0}
	<p>{empty}</p>
{:else}
	<ul class="room-list">
		{#each rooms as room (room.id)}
			{@const href = resolve('/games/liars-dice/[id]', { id: room.id })}
			{@const names = room.members.map((member) => member.name).join(', ')}
			<li class="room-row">
				<div class="room-info">
					{#if joinable}<strong>{names}</strong>{:else}<a {href}>{names}</a>{/if}
					<p class="room-status">
						{room.status === 'waiting' ? 'Waiting to start' : 'In progress'}, {room.members.length}
						{room.members.length === 1 ? 'player' : 'players'}
					</p>
				</div>
				{#if joinable && room.members.length < MAX_PLAYERS}
					<form method="POST" action="{href}?/join">
						<button class="button" aria-label="Join {names}">Join</button>
					</form>
				{/if}
			</li>
		{/each}
	</ul>
{/if}

<style>
	.room-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		padding: 0;
		list-style: none;
	}

	.room-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-sm);
		padding: var(--space-sm) var(--space-md);
		border: 1px solid var(--color-line);
		border-radius: var(--radius);
	}

	.room-info {
		min-width: 0;
		overflow-wrap: anywhere;
	}

	.room-status {
		margin: 0;
		color: var(--color-ink-muted);
	}
</style>
