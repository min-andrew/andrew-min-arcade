import { redirect } from '@sveltejs/kit';
import type { OkResponse } from '@min-andrew/arcade-core';
import { api } from '#lib/server/api.ts';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ cookies, fetch }) => {
		await api<OkResponse>(fetch, '/api/auth/logout', { method: 'POST' });
		cookies.delete('session', { path: '/' });
		redirect(303, '/');
	}
};
