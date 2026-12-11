<script lang="ts">
	import { page } from '$app/state';
	import { MIN_PLAYERS, type ClientMessage, type Reveal, type RoomState } from '@min-andrew/arcade-core';
	import BidForm from './BidForm.svelte';
	import DiceRow from './DiceRow.svelte';
	import PlayerList from './PlayerList.svelte';
	import RevealPanel from './RevealPanel.svelte';
	import { describeBid } from './words.ts';

	let { live, send }: { live: RoomState; send: (message: ClientMessage) => void } = $props();

	const { room, game, you, notice } = $derived(live);
	const me = $derived(game?.players.find((player) => player.id === you));
	const connected = $derived(room.members.filter((member) => member.connected).length);

	const nameOf = (id: string | null): string =>
		id === you ? 'You' : (game?.players.find((player) => player.id === id)?.name ?? 'A player');

	const revealText = ({ challengerId, bid, count, bidStands, loserId }: Reveal): string =>
		`${nameOf(challengerId)} challenged the bid of ${describeBid(bid)}. The table had ${count}, so the bid ` +
		`${bidStands ? 'was good' : 'was a lie'} and ${loserId === you ? 'you' : nameOf(loserId)} lost a die.`;

	let copied = $state(false);
</script>

<!-- Screen readers announce each line as it changes -->
<div class="status" aria-live="polite">
	{#if room.status === 'abandoned'}
		<p>The server restarted during this game, so it can't be finished. Start a new room to play again.</p>
	{:else if room.status === 'waiting'}
		<p>Waiting to start. {connected} of at least {MIN_PLAYERS} players connected.</p>
	{:else if game}
		{#if game.lastReveal}<p>{revealText(game.lastReveal)}</p>{/if}
		<p class="turn">
			{#if game.status === 'finished'}
				{nameOf(game.winner)} won the game!
			{:else if game.turn === you}
				Your turn. {game.bid ? 'Raise the bid or challenge it.' : 'Make the first bid.'}
			{:else}
				Waiting for {nameOf(game.turn)}.
			{/if}
		</p>
	{/if}
	{#if notice}<p>{notice}.</p>{/if}
</div>

<div class="table">
	<div class="main">
		{#if room.status === 'waiting'}
			<h2>Invite players</h2>
			<label for="room-link">Share this link</label>
			<div class="share">
				<input id="room-link" readonly value={page.url.href} />
				<button
					class="button button-quiet"
					onclick={async () => {
						await navigator.clipboard.writeText(page.url.href);
						copied = true;
					}}
				>
					{copied ? 'Copied' : 'Copy'}
				</button>
			</div>
			<button class="button" disabled={connected < MIN_PLAYERS} onclick={() => send({ type: 'start', payload: {} })}>
				Start game
			</button>
		{:else if game?.status === 'playing'}
			<h2>Round {game.round}</h2>
			<p>
				{#if game.bid}
					Current bid: <strong>{describeBid(game.bid)}</strong>, by {game.bid.playerId === you
						? 'you'
						: nameOf(game.bid.playerId)}.
				{:else}
					No bid yet.
				{/if}
				{game.totalDice} dice on the table.
			</p>
			{#if me?.dice?.length}
				<h3>Your dice</h3>
				<DiceRow dice={me.dice} label="Your dice" />
			{:else}
				<p>You're out of dice, but you can keep watching.</p>
			{/if}
			{#if game.turn === you}
				{#key game.round}
					<BidForm
						current={game.bid}
						totalDice={game.totalDice}
						onbid={(bid) => send({ type: 'bid', payload: bid })}
						onchallenge={() => send({ type: 'challenge', payload: {} })}
					/>
				{/key}
			{/if}
		{/if}
		{#if game?.lastReveal}
			<RevealPanel reveal={game.lastReveal} {nameOf} />
		{/if}
	</div>

	<section aria-labelledby="players-heading">
		<h2 id="players-heading">Players</h2>
		<PlayerList members={room.members} {game} {you} />
	</section>
</div>

<style>
	.status {
		padding: var(--space-md);
		border-left: 4px solid var(--color-accent);
		background-color: var(--color-surface);
	}

	.status p {
		margin: 0;
	}

	.turn {
		font-weight: 700;
	}

	.table {
		display: grid;
		grid-template-columns: 2fr minmax(16rem, 1fr);
		gap: var(--space-lg);
	}

	.main {
		min-width: 0;
	}

	.share {
		display: flex;
		gap: var(--space-sm);
		margin-bottom: var(--space-md);
	}

	.share input {
		flex: 1;
		min-width: 0;
		min-height: var(--tap);
		padding: 0 var(--space-sm);
		border: 2px solid var(--color-ink-muted);
		border-radius: var(--radius);
		font: inherit;
		color: inherit;
	}

	button:disabled {
		cursor: not-allowed;
		opacity: 0.6;
	}

	@media (max-width: 48rem) {
		.table {
			grid-template-columns: 1fr;
			gap: 0;
		}
	}
</style>
