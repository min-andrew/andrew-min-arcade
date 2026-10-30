<script>
	// One square. `showAnswer` renders the letter instead of an input.
	let { cell, showAnswer = false } = $props();
</script>

{#if !cell.open}
	<div class="cell cell-block"></div>
{:else if showAnswer}
	<div class="cell cell-answer">{cell.letter}</div>
{:else}
	<label class="cell">
		{#if cell.number}
			<span class="cell-number" aria-hidden="true">{cell.number}</span>
		{/if}
		<span class="visually-hidden">{cell.label}</span>
		<input type="text" maxlength="1" autocomplete="off" spellcheck="false" />
	</label>
{/if}

<style>
	.cell {
		position: relative;
		aspect-ratio: 1 / 1;
		min-width: var(--tap);
		background-color: var(--color-page);
	}

	.cell-block {
		background-color: var(--color-ink);
	}

	.cell-answer {
		display: grid;
		place-items: center;
		font-size: var(--text-xl);
		font-weight: 700;
	}

	.cell-number {
		position: absolute;
		top: 2px;
		left: 4px;
		z-index: 1;
		font-size: 0.75rem;
		line-height: 1;
		color: var(--color-ink-muted);
		pointer-events: none;
	}

	input {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		margin: 0;
		padding: 0;
		border: 0;
		border-radius: 0;
		background-color: transparent;
		font: inherit;
		font-size: var(--text-xl);
		font-weight: 700;
		text-align: center;
		text-transform: uppercase;
		color: var(--color-ink);
		caret-color: var(--color-accent);
		transition: background-color 150ms ease;
	}

	input:hover {
		background-color: var(--color-surface);
	}

	input:focus-visible {
		outline: 3px solid var(--color-accent);
		outline-offset: -3px;
		background-color: var(--color-accent-soft);
	}
</style>
