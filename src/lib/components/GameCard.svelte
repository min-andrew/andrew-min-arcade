<script lang="ts">
	// A game in the home page lineup. Set `live` once the game is playable.
	interface Props {
		title: string;
		description: string;
		live?: boolean;
	}

	let { title, description, live = false }: Props = $props();
</script>

<li class="game-card" class:game-card-live={live}>
	<h3>{title}</h3>
	<p>{description} {live ? 'Available now.' : 'Coming soon.'}</p>
</li>

<style>
	.game-card {
		padding: var(--space-md);
		border: 1px solid var(--color-line);
		border-radius: var(--radius);
	}

	p {
		margin: 0;
		color: var(--color-ink-muted);
	}

	.game-card-live {
		border: 2px solid var(--color-accent);
	}
</style>
