import { redirect } from '@sveltejs/kit';
import { api } from '#lib/server/api.js';

export const actions = {
	default: async ({ cookies, fetch }) => {
		await api(fetch, '/api/auth/logout', { method: 'POST' });
		cookies.delete('session', { path: '/' });
		redirect(303, '/');
	}
};
