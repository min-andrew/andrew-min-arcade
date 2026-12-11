<script lang="ts" module>
	export type CellKind = 'water' | 'ship' | 'hit' | 'miss' | 'sunk';
</script>

<script lang="ts">
	// Each state has its own shape, so they can be told apart without color:
	// ship = solid block, hit = X, sunk = block with an X, miss = dot.
	let { kind }: { kind: CellKind } = $props();
</script>

{#if kind !== 'water'}
	<svg class="cell-icon cell-icon-{kind}" viewBox="0 0 20 20" aria-hidden="true">
		{#if kind === 'ship'}
			<rect x="2" y="2" width="16" height="16" rx="3" />
		{:else if kind === 'miss'}
			<circle cx="10" cy="10" r="3.5" />
		{:else if kind === 'hit'}
			<path d="M4 4 16 16M16 4 4 16" />
		{:else}
			<rect x="2" y="2" width="16" height="16" rx="3" />
			<path d="M5 5 15 15M15 5 5 15" />
		{/if}
	</svg>
{/if}

<style>
	.cell-icon {
		display: block;
		width: 100%;
		height: 100%;
	}

	.cell-icon-ship rect {
		fill: var(--color-ink-muted);
	}

	.cell-icon-miss circle {
		fill: var(--color-ink-muted);
	}

	.cell-icon-hit path {
		stroke: var(--color-danger);
		stroke-width: 3.5;
		stroke-linecap: round;
	}

	.cell-icon-sunk rect {
		fill: var(--color-ink);
	}

	.cell-icon-sunk path {
		stroke: var(--color-page);
		stroke-width: 2.5;
		stroke-linecap: round;
	}
</style>
