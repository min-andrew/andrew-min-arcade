<script lang="ts">
	import type { Reveal } from '@min-andrew/arcade-core';
	import DiceRow from './DiceRow.svelte';

	let { reveal, nameOf }: { reveal: Reveal; nameOf: (id: string | null) => string } = $props();
</script>

<section aria-labelledby="reveal-heading">
	<h2 id="reveal-heading">Round {reveal.round} dice</h2>
	<p>The filled-in dice counted toward the bid. Ones are wild.</p>
	<ul>
		{#each Object.entries(reveal.dice) as [playerId, dice] (playerId)}
			<li>
				<strong>{nameOf(playerId)}</strong>
				<DiceRow {dice} label="Dice" counts={(die) => die === 1 || die === reveal.bid.face} />
			</li>
		{/each}
	</ul>
</section>

<style>
	ul {
		display: flex;
		flex-direction: column;
		gap: var(--space-md);
		padding: 0;
		list-style: none;
	}

	strong {
		overflow-wrap: anywhere;
	}
</style>
