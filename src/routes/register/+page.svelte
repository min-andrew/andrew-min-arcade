<script lang="ts">
	import AuthForm from '#lib/components/AuthForm.svelte';

	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
</script>

<svelte:head>
	<title>Register | Andrew's Arcade</title>
</svelte:head>

<h1>Create an account</h1>

<AuthForm {form} submitLabel="Create account" pendingLabel="Creating account…" />
