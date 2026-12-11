<script lang="ts">
	import '../app.css';
	import { navigating } from '$app/state';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';

	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
</script>

<SiteHeader user={data.user} />

{#if navigating.to}
	<div class="loading-bar" role="status">
		<span class="visually-hidden">Loading</span>
	</div>
{/if}

<main>
	{@render children()}
</main>

<SiteFooter />

<style>
	.loading-bar {
		position: fixed;
		top: 0;
		left: 0;
		z-index: 20;
		width: 100%;
		height: 4px;
		overflow: hidden;
		background-color: var(--color-accent-soft);
	}

	.loading-bar::after {
		content: '';
		position: absolute;
		top: 0;
		left: -40%;
		width: 40%;
		height: 100%;
		background-color: var(--color-accent);
		animation: slide 1s ease-in-out infinite;
	}

	@keyframes slide {
		to {
			left: 100%;
		}
	}
</style>
