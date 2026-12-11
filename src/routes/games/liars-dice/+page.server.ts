import { error, fail, redirect } from '@sveltejs/kit';
import type { RoomListResponse, RoomResponse } from '@min-andrew/arcade-core';
import { api } from '#lib/server/api.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch }) => {
	const result = await api<RoomListResponse>(fetch, '/api/liars-dice');
	if (!result.ok) error(result.status, result.data.error);
	return result.data;
};

export const actions: Actions = {
	create: async ({ fetch }) => {
		const result = await api<RoomResponse>(fetch, '/api/liars-dice', { method: 'POST' });
		if (!result.ok) return fail(result.status, { error: result.data.error });
		redirect(303, `/games/liars-dice/${result.data.room.id}`);
	}
};
