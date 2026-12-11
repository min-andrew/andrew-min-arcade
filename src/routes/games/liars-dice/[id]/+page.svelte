<script lang="ts">
	import { resolve } from '$app/paths';
	import LiveRoom from '#lib/liars/LiveRoom.svelte';
	import { RoomConnection } from '#lib/liars/connection.svelte.ts';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();

	const { room, isMember, socketUrl } = $derived(data);
	const winner = $derived(room.members.find((member) => member.id === room.winner));

	let connection = $state.raw<RoomConnection>();
	$effect(() => {
		if (!isMember || winner) return;
		const current = new RoomConnection(room.id, socketUrl);
		connection = current;
		current.start();
		return () => current.stop();
	});
</script>

<svelte:head>
	<title>Liar's Dice room | Andrew's Arcade</title>
</svelte:head>

<p><a href={resolve('/games/liars-dice')}>All rooms</a></p>
<h1>Liar's Dice</h1>

{#if winner}
	<p>This game is over. {winner.name} won.</p>
{:else if !isMember}
	{#if form?.error}
		<p class="form-error" role="alert">{form.error}</p>
	{/if}
	<h2>Players</h2>
	<ul>
		{#each room.members as member (member.id)}
			<li>{member.name}</li>
		{/each}
	</ul>
	<form method="POST" action="?/join">
		<button class="button">Join this room</button>
	</form>
{:else}
	<div role="status">
		{#if connection?.status === 'reconnecting'}
			<p class="form-error">Connection lost. Reconnecting…</p>
		{:else if !connection || connection.status === 'connecting'}
			<p>Connecting… The game server can take a minute to wake up.</p>
		{/if}
	</div>
	<div role="alert">
		{#if connection?.error}<p class="form-error">{connection.error}</p>{/if}
	</div>
	{#if connection?.state}
		<LiveRoom live={connection.state} send={(message) => connection?.send(message)} />
	{/if}
{/if}
