<script lang="ts">
	let { score, bestScore, onnewgame }: { score: number; bestScore: number; onnewgame: () => void } = $props();
</script>

<div class="score-panel">
	<dl class="scores">
		<div class="score">
			<dt>Score</dt>
			<dd>{score}</dd>
		</div>
		<div class="score">
			<dt>Best</dt>
			<dd>{bestScore}</dd>
		</div>
	</dl>
	<button class="button" onclick={onnewgame}>New game</button>
</div>

<style>
	.score-panel {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-md);
		width: min(100%, 28rem);
		margin-bottom: var(--space-md);
	}

	.scores {
		display: flex;
		gap: var(--space-sm);
		margin: 0;
	}

	.score {
		min-width: 5rem;
		padding: var(--space-xs) var(--space-md);
		border-radius: var(--radius);
		background-color: var(--color-surface);
		text-align: center;
	}

	dt {
		font-size: var(--text-sm);
		color: var(--color-ink-muted);
	}

	dd {
		margin: 0;
		font-size: var(--text-lg);
		font-weight: 700;
	}
</style>
