<script lang="ts">
	import { enhance } from '$app/forms';
	import { resolve } from '$app/paths';
	import RoomList from '#lib/liars/RoomList.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	let creating = $state(false);
</script>

<svelte:head>
	<title>Liar's Dice | Andrew's Arcade</title>
</svelte:head>

<h1>Liar's Dice</h1>
<p class="prose">
	Everyone rolls five dice in secret. Take turns bidding on how many dice on the whole table show a
	face (ones are wild), or challenge the last bid. Whoever is wrong loses a die, and the last player
	with dice wins. Three to six players, live.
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
		<button class="button" disabled={creating}>{creating ? 'Creating room…' : 'New room'}</button>
	</form>

	<h2>Your rooms</h2>
	<RoomList rooms={data.mine} empty="You aren't in any rooms yet." />
{:else}
	<p><a class="button" href={resolve('/login')}>Log in to play</a></p>
{/if}

<h2>Open rooms</h2>
<RoomList rooms={data.open} joinable={Boolean(data.user)} empty="No rooms are waiting for players right now." />
