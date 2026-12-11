<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';
</script>

<svelte:head>
	<title>{page.status} | Andrew's Arcade</title>
</svelte:head>

<h1>{page.status}</h1>
<p>{page.error?.message}</p>
{#if page.status === 401}
	<p><a class="button" href={resolve('/login')}>Log in</a></p>
{:else}
	<p><a href={resolve('/')}>Back to the arcade</a></p>
{/if}
