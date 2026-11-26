<script>
	import AuthForm from '#lib/components/AuthForm.svelte';

	let { form } = $props();
</script>

<svelte:head>
	<title>Log in | Andrew's Arcade</title>
</svelte:head>

<h1>Log in</h1>

<AuthForm {form} submitLabel="Log in" pendingLabel="Logging in…" />
