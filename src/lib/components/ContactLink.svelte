<script lang="ts">
	// One way to reach me. `icon` is a snippet holding the SVG paths.
	import type { Snippet } from 'svelte';

	interface Props {
		href: string;
		label: string;
		detail: string;
		icon: Snippet;
	}

	let { href, label, detail, icon }: Props = $props();
</script>

<li>
	<a class="contact-link" {href}>
		<svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true">
			{@render icon()}
		</svg>
		<span class="contact-label">{label}</span>
		<span class="contact-detail">{detail}</span>
	</a>
</li>

<style>
	.contact-link {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-xs) var(--space-md);
		min-height: var(--tap);
		padding: var(--space-sm) var(--space-md);
		border: 1px solid var(--color-line);
		border-radius: var(--radius);
		color: var(--color-ink);
		text-decoration: none;
		transition: border-color 150ms ease;
	}

	.contact-link:hover {
		border-color: var(--color-accent);
	}

	.contact-icon {
		width: 24px;
		height: 24px;
		fill: none;
		stroke: var(--color-accent);
		stroke-width: 2;
		stroke-linecap: round;
		stroke-linejoin: round;
	}

	.contact-label {
		font-weight: 700;
	}

	.contact-detail {
		margin-left: auto;
		color: var(--color-ink-muted);
		overflow-wrap: anywhere;
	}
</style>
