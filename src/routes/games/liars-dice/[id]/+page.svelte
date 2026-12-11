<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
</script>

<svelte:head>
	<title>Liar's Dice room | Andrew's Arcade</title>
</svelte:head>

<p><a href={resolve('/games/liars-dice')}>All rooms</a></p>
<h1>Liar's Dice</h1>

{#if form?.error}
	<p class="form-error" role="alert">{form.error}</p>
{/if}

<h2>Players</h2>
<ul>
	{#each data.room.members as member (member.id)}
		<li>{member.name}</li>
	{/each}
</ul>

{#if !data.isMember}
	<form method="POST" action="?/join">
		<button class="button">Join this room</button>
	</form>
{/if}
