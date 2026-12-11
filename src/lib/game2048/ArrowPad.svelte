<script lang="ts">
	// On-screen arrows for touch screens. Sends the direction up to the parent.
	import type { Direction } from '@min-andrew/arcade-core';

	let { onmove }: { onmove: (direction: Direction) => void } = $props();

	const buttons: { direction: Direction; label: string; symbol: string }[] = [
		{ direction: 'up', label: 'Move up', symbol: '↑' },
		{ direction: 'left', label: 'Move left', symbol: '←' },
		{ direction: 'down', label: 'Move down', symbol: '↓' },
		{ direction: 'right', label: 'Move right', symbol: '→' }
	];
</script>

<div class="arrow-pad">
	{#each buttons as button (button.direction)}
		<button
			class="arrow arrow-{button.direction}"
			aria-label={button.label}
			onclick={() => onmove(button.direction)}
		>
			<span aria-hidden="true">{button.symbol}</span>
		</button>
	{/each}
</div>

<style>
	/* Hidden on desktop; shown on touch screens and narrow windows */
	.arrow-pad {
		display: none;
	}

	@media (pointer: coarse), (max-width: 40rem) {
		.arrow-pad {
			display: grid;
			grid-template-areas:
				'. up .'
				'left down right';
			grid-template-columns: repeat(3, 4rem);
			gap: var(--space-sm);
			justify-content: center;
			margin-top: var(--space-lg);
		}
	}

	.arrow {
		height: 4rem;
		border: 2px solid var(--color-accent);
		border-radius: var(--radius);
		background-color: var(--color-page);
		font-size: var(--text-xl);
		color: var(--color-accent);
		cursor: pointer;
		touch-action: manipulation;
	}

	.arrow:active {
		background-color: var(--color-accent-soft);
	}

	.arrow-up { grid-area: up; }
	.arrow-left { grid-area: left; }
	.arrow-down { grid-area: down; }
	.arrow-right { grid-area: right; }
</style>
