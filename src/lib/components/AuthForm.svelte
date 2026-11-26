<script>
	import { enhance } from '$app/forms';

	let { form, submitLabel, pendingLabel } = $props();

	let submitting = $state(false);
</script>

<form
	method="POST"
	class="auth-form"
	use:enhance={() => {
		submitting = true;
		return async ({ update }) => {
			await update();
			submitting = false;
		};
	}}
>
	{#if form?.error}
		<p class="form-error" role="alert">{form.error}</p>
	{/if}

	<label for="email">Email</label>
	<input id="email" name="email" type="email" required />

	<label for="password">Password (at least 8 characters)</label>
	<input id="password" name="password" type="password" required />

	<button class="button" disabled={submitting}>{submitting ? pendingLabel : submitLabel}</button>
</form>

<style>
	.auth-form {
		display: flex;
		flex-direction: column;
		max-width: 24rem;
	}

	label {
		margin-bottom: var(--space-xs);
		font-weight: 700;
	}

	input {
		min-height: var(--tap);
		margin-bottom: var(--space-md);
		padding: 0 var(--space-sm);
		border: 2px solid var(--color-ink-muted);
		border-radius: var(--radius);
		font: inherit;
	}

	.form-error {
		padding: var(--space-sm) var(--space-md);
		border-left: 4px solid var(--color-danger);
		color: var(--color-danger);
	}
</style>
