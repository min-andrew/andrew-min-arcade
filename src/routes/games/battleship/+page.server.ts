import { error, fail, redirect } from '@sveltejs/kit';
import type { BattleshipGameResponse, BattleshipListResponse } from '@min-andrew/arcade-core';
import { api } from '#lib/server/api.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch }) => {
	const result = await api<BattleshipListResponse>(fetch, '/api/games');
	if (!result.ok) error(result.status, result.data.error);
	return result.data;
};

export const actions: Actions = {
	create: async ({ fetch }) => {
		const result = await api<BattleshipGameResponse>(fetch, '/api/games', { method: 'POST' });
		if (!result.ok) return fail(result.status, { error: result.data.error });
		redirect(303, `/games/battleship/${result.data.game.id}`);
	},

	join: async ({ request, fetch }) => {
		const id = String((await request.formData()).get('id'));
		const result = await api<BattleshipGameResponse>(fetch, `/api/games/${id}/players`, { method: 'POST' });
		if (!result.ok) return fail(result.status, { error: result.data.error });
		redirect(303, `/games/battleship/${id}`);
	}
};
