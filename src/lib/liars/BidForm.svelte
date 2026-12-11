<script lang="ts">
	import { untrack } from 'svelte';
	import { isHigherBid, type Bid } from '@min-andrew/arcade-core';
	import { describeBid, faceName } from './words.ts';

	interface Props {
		current: Bid | null;
		totalDice: number;
		onbid: (bid: Bid) => void;
		onchallenge: () => void;
	}

	let { current, totalDice, onbid, onchallenge }: Props = $props();

	// Start at the lowest bid that raises the current one
	const lowestRaise = (bid: Bid | null): Bid =>
		!bid
			? { quantity: 1, face: 2 }
			: bid.face < 6
				? { quantity: bid.quantity, face: bid.face + 1 }
				: { quantity: bid.quantity + 1, face: 2 };

	let offer = $state(untrack(() => lowestRaise(current)));

	// The same rules the server uses, for quick feedback. The server still checks every bid.
	const problem = $derived(
		offer.quantity > totalDice
			? `There are only ${totalDice} dice on the table.`
			: !isHigherBid(offer, current)
				? current
					? `Raise ${describeBid(current)}: bid more dice, or the same number of a higher face.`
					: 'Bid at least 1 die.'
				: null
	);
</script>

<form
	onsubmit={(event) => {
		event.preventDefault();
		onbid(offer);
	}}
>
	<div class="fields">
		<label>
			How many dice
			<input type="number" min="1" max={totalDice} required bind:value={offer.quantity} aria-describedby="bid-problem" />
		</label>
		<label>
			Showing
			<select bind:value={offer.face} aria-describedby="bid-problem">
				{#each [2, 3, 4, 5, 6] as face (face)}
					<option value={face}>{faceName(face)}</option>
				{/each}
			</select>
		</label>
	</div>
	<p id="bid-problem" aria-live="polite">{problem ?? ''}</p>
	<div class="actions">
		<button class="button" disabled={problem !== null}>Bid</button>
		{#if current}
			<button type="button" class="button button-quiet" onclick={onchallenge}>Challenge</button>
		{/if}
	</div>
</form>

<style>
	form {
		margin-top: var(--space-md);
	}

	.fields,
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-md);
	}

	label {
		display: flex;
		flex-direction: column;
		gap: var(--space-xs);
		font-weight: 700;
	}

	input,
	select {
		width: 8rem;
		min-height: var(--tap);
		padding: 0 var(--space-sm);
		border: 2px solid var(--color-ink-muted);
		border-radius: var(--radius);
		background-color: var(--color-page);
		font: inherit;
		color: inherit;
	}

	p {
		min-height: 1.6em;
		margin: var(--space-sm) 0;
		color: var(--color-ink-muted);
	}

	button:disabled {
		cursor: not-allowed;
		opacity: 0.6;
	}
</style>
