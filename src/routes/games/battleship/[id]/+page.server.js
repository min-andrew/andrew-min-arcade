import { error, fail } from '@sveltejs/kit';
import { api } from '#lib/server/api.js';

export async function load({ fetch, params }) {
	const result = await api(fetch, `/api/games/${params.id}`);
	if (!result.ok) error(result.status, result.data.error);
	return { game: result.data.game };
}

export const actions = {
	shoot: async ({ request, fetch, params }) => {
		const [x, y] = String((await request.formData()).get('cell')).split(',').map(Number);
		const result = await api(fetch, `/api/games/${params.id}/shots`, { method: 'POST', body: { x, y } });
		if (!result.ok) return fail(result.status, { error: result.data.error });
		return { shot: result.data.shot };
	}
};
