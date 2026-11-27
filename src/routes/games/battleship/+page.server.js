import { error, fail, redirect } from '@sveltejs/kit';
import { api } from '#lib/server/api.js';

export async function load({ fetch }) {
	const result = await api(fetch, '/api/games');
	if (!result.ok) error(result.status, result.data.error);
	return result.data;
}

export const actions = {
	create: async ({ fetch }) => {
		const result = await api(fetch, '/api/games', { method: 'POST' });
		if (!result.ok) return fail(result.status, { error: result.data.error });
		redirect(303, `/games/battleship/${result.data.game.id}`);
	},

	join: async ({ request, fetch }) => {
		const id = String((await request.formData()).get('id'));
		const result = await api(fetch, `/api/games/${id}/players`, { method: 'POST' });
		if (!result.ok) return fail(result.status, { error: result.data.error });
		redirect(303, `/games/battleship/${id}`);
	}
};
