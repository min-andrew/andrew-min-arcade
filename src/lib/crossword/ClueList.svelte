<script lang="ts">
	import type { Clue } from './puzzle.ts';

	let { heading, clues }: { heading: string; clues: Clue[] } = $props();
</script>

<h3>{heading}</h3>
<ol class="clue-list">
	{#each clues as clue (clue.number)}
		<li value={clue.number}>{clue.text}</li>
	{/each}
</ol>

<style>
	.clue-list {
		padding-left: var(--space-lg);
	}

	.clue-list li::marker {
		font-weight: 700;
		color: var(--color-accent);
	}
</style>
