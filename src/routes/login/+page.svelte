<script lang="ts">
	import AuthForm from '#lib/components/AuthForm.svelte';

	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<svelte:head>
	<title>Log in | Andrew's Arcade</title>
</svelte:head>

<h1>Log in</h1>

<AuthForm {form} submitLabel="Log in" pendingLabel="Logging in…" />
