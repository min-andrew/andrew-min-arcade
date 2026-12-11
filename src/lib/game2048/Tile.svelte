<script lang="ts">
	import { scale } from 'svelte/transition';

	let { value, row, col }: { value: number; row: number; col: number } = $props();
</script>

<!-- New and merged tiles pop in; unchanged tiles keep their element -->
<div
	class="tile tile-{value > 2048 ? 'max' : value}"
	class:tile-long={value >= 1024}
	style:grid-row={row + 1}
	style:grid-column={col + 1}
	in:scale={{ start: 0.6, duration: 150 }}
>
	{value}
</div>

<style>
	.tile {
		display: grid;
		place-items: center;
		border-radius: var(--radius);
		font-size: var(--text-xl);
		font-weight: 700;
		color: var(--color-ink);
	}

	/* Four-digit numbers need a smaller size to fit on a phone */
	.tile-long {
		font-size: var(--text-lg);
	}

	.tile-2 { background-color: var(--tile-2); }
	.tile-4 { background-color: var(--tile-4); }
	.tile-8 { background-color: var(--tile-8); }
	.tile-16 { background-color: var(--tile-16); }
	.tile-32 { background-color: var(--tile-32); }
	.tile-64 { background-color: var(--tile-64); }

	/* From 128 up the tiles are dark, so the numbers turn white */
	.tile-128 { background-color: var(--tile-128); color: var(--color-page); }
	.tile-256 { background-color: var(--tile-256); color: var(--color-page); }
	.tile-512 { background-color: var(--tile-512); color: var(--color-page); }
	.tile-1024 { background-color: var(--tile-1024); color: var(--color-page); }
	.tile-2048 { background-color: var(--tile-2048); color: var(--color-page); }
	.tile-max { background-color: var(--tile-max); color: var(--color-page); }
</style>
