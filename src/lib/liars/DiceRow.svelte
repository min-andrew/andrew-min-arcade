<script lang="ts">
	import Die from './Die.svelte';

	interface Props {
		dice: number[];
		label: string;
		counts?: (die: number) => boolean;
	}

	let { dice, label, counts = () => false }: Props = $props();
</script>

<div class="dice" role="img" aria-label="{label}: {dice.join(', ')}">
	{#each dice as die, index (index)}
		<Die value={die} counted={counts(die)} />
	{/each}
</div>

<style>
	.dice {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-sm);
	}
</style>
