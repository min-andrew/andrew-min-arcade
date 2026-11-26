import { fail, redirect } from '@sveltejs/kit';
import { api } from '#lib/server/api.js';

export const actions = {
	default: async ({ request, cookies, fetch }) => {
		const form = await request.formData();
		const email = String(form.get('email'));
		const password = String(form.get('password'));

		const result = await api(fetch, '/api/auth/signup', { method: 'POST', body: { email, password } });
		if (!result.ok) return fail(result.status, { error: result.data.error });

		cookies.set('session', result.data.token, { path: '/' });
		redirect(303, '/');
	}
};
