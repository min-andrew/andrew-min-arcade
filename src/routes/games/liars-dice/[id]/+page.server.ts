import { error, fail, redirect } from '@sveltejs/kit';
import type { RoomResponse } from '@min-andrew/arcade-core';
import { api, API_URL } from '#lib/server/api.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch, params, locals }) => {
	const result = await api<RoomResponse>(fetch, `/api/liars-dice/${params.id}`);
	if (!result.ok) error(result.status, result.data.error);

	const { room } = result.data;
	const isMember = room.members.some((member) => member.id === locals.user?.id);
	if (!isMember && room.status !== 'waiting') error(409, 'This game has already started');
	return { room, isMember, socketUrl: `${API_URL.replace(/^http/, 'ws')}/ws` };
};

export const actions: Actions = {
	join: async ({ fetch, params }) => {
		const result = await api<RoomResponse>(fetch, `/api/liars-dice/${params.id}/players`, { method: 'POST' });
		if (!result.ok) return fail(result.status, { error: result.data.error });
		redirect(303, `/games/liars-dice/${params.id}`);
	}
};
