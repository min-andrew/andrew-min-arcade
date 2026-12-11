<script lang="ts">
	import ContactLink from '#lib/components/ContactLink.svelte';
</script>

<svelte:head>
	<title>Contact | Andrew's Arcade</title>
	<meta name="description" content="How to reach Andrew." />
</svelte:head>

<h1>Contact</h1>
<p class="prose">
	Email is the best way to reach me. I'm happy to talk about frontend engineering, open roles, or
	anything on this site.
</p>

<ul class="contact-list">
	<ContactLink href="mailto:min.an@northeastern.edu" label="Email" detail="min.an@northeastern.edu">
		{#snippet icon()}
			<rect x="3" y="5" width="18" height="14" rx="2" />
			<polyline points="3,7 12,13 21,7" />
		{/snippet}
	</ContactLink>
	<ContactLink href="https://github.com/min-andrew" label="GitHub" detail="min-andrew">
		{#snippet icon()}
			<circle cx="6" cy="5" r="2" />
			<circle cx="6" cy="19" r="2" />
			<circle cx="18" cy="9" r="2" />
			<path d="M6 7v10M18 11c0 4-6 3-12 6" />
		{/snippet}
	</ContactLink>
	<ContactLink href="https://www.linkedin.com/in/andrew-min-8a957ba7/" label="LinkedIn" detail="andrew-min">
		{#snippet icon()}
			<rect x="3" y="3" width="18" height="18" rx="3" />
			<path d="M8 11v6M8 7.5v.5M12 17v-6M12 13.5c0-1.5 1-2.5 2.5-2.5S17 12 17 13.5V17" />
		{/snippet}
	</ContactLink>
</ul>

<style>
	.contact-list {
		display: flex;
		flex-direction: column;
		gap: var(--space-sm);
		max-width: 32rem;
		padding: 0;
		list-style: none;
	}
</style>
