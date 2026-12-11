import { error, fail } from '@sveltejs/kit';
import type { BattleshipGameResponse, ShotResponse } from '@min-andrew/arcade-core';
import { api } from '#lib/server/api.ts';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch, params }) => {
	const result = await api<BattleshipGameResponse>(fetch, `/api/games/${params.id}`);
	if (!result.ok) error(result.status, result.data.error);
	return { game: result.data.game };
};

export const actions: Actions = {
	shoot: async ({ request, fetch, params }) => {
		const [x, y] = String((await request.formData()).get('cell')).split(',').map(Number);
		const result = await api<ShotResponse>(fetch, `/api/games/${params.id}/shots`, { method: 'POST', body: { x, y } });
		if (!result.ok) return fail(result.status, { error: result.data.error });
		return { shot: result.data.shot };
	}
};
