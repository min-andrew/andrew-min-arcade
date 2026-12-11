<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import GameList from '#lib/battleship/GameList.svelte';

	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	let creating = $state(false);
</script>

<svelte:head>
	<title>Battleship | Andrew's Arcade</title>
</svelte:head>

<h1>Battleship</h1>
<p class="prose">
	Sink all five enemy ships before they sink yours. The board doesn't update live, so refresh to see
	your opponent's latest move.
</p>

{#if form?.error}
	<p class="form-error" role="alert">{form.error}</p>
{/if}

{#if data.user}
	<form
		method="POST"
		action="?/create"
		use:enhance={() => {
			creating = true;
			return async ({ update }) => {
				await update();
				creating = false;
			};
		}}
	>
		<button class="button" disabled={creating}>{creating ? 'Creating game…' : 'New game'}</button>
	</form>

	<h2>Your games</h2>
	<GameList games={data.mine} user={data.user} empty="You aren't in any games yet." />
{:else}
	<p><a class="button" href={resolve('/login')}>Log in to play</a></p>
{/if}

<h2>Open games</h2>
<GameList
	games={data.open}
	user={data.user}
	joinable={Boolean(data.user)}
	empty="No one is waiting for an opponent right now."
/>
