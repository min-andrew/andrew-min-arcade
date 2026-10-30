<script>
	// A game in the home page lineup. Pass `href` once the game is playable.
	let { title, description, href = undefined } = $props();
</script>

<li class="game-card" class:game-card-live={href}>
	<h3>
		{#if href}
			<a {href}>{title}</a>
		{:else}
			{title}
		{/if}
	</h3>
	<p>{description}</p>
	<p class="game-status">{href ? 'Play now' : 'Coming soon'}</p>
</li>

<style>
	.game-card {
		display: flex;
		flex-direction: column;
		padding: var(--space-md);
		border: 1px solid var(--color-line);
		border-radius: var(--radius);
	}

	/* Playable games get the accent border */
	.game-card-live {
		border: 2px solid var(--color-accent);
	}

	h3 {
		margin-bottom: var(--space-xs);
	}

	p {
		margin: 0;
		color: var(--color-ink-muted);
	}

	.game-status {
		margin-top: auto;
		padding-top: var(--space-sm);
		font-size: var(--text-sm);
		font-weight: 700;
	}

	.game-card-live .game-status {
		color: var(--color-accent);
	}
</style>
