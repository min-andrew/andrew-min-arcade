<script>
	import AuthForm from '#lib/components/AuthForm.svelte';

	let { form } = $props();
</script>

<svelte:head>
	<title>Register | Andrew's Arcade</title>
</svelte:head>

<h1>Create an account</h1>

<AuthForm {form} submitLabel="Create account" pendingLabel="Creating account…" />
