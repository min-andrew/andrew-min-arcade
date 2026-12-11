<script lang="ts">
	// Decorative: whatever shows dice also writes out their values for screen readers
	let { value, counted = false }: { value: number; counted?: boolean } = $props();

	// Where the pips go on each face, on a 24 by 24 grid
	const PIPS: Record<number, [number, number][]> = {
		1: [[12, 12]],
		2: [[7, 7], [17, 17]],
		3: [[6, 6], [12, 12], [18, 18]],
		4: [[7, 7], [17, 7], [7, 17], [17, 17]],
		5: [[6, 6], [18, 6], [12, 12], [6, 18], [18, 18]],
		6: [[7, 6], [17, 6], [7, 12], [17, 12], [7, 18], [17, 18]]
	};
</script>

<svg class:counted viewBox="0 0 24 24" aria-hidden="true">
	<rect x="1.5" y="1.5" width="21" height="21" rx="4" />
	{#each PIPS[value] as [cx, cy], index (index)}
		<circle {cx} {cy} r="2.2" />
	{/each}
</svg>

<style>
	svg {
		flex: none;
		width: 2.5rem;
		height: 2.5rem;
	}

	rect {
		fill: var(--color-page);
		stroke: var(--color-ink-muted);
		stroke-width: 1;
	}

	circle {
		fill: var(--color-ink);
	}

	/* Counted dice are filled in, so they stand out without relying on hue */
	.counted rect {
		fill: var(--color-accent);
		stroke: var(--color-accent);
	}

	.counted circle {
		fill: var(--color-page);
	}
</style>
