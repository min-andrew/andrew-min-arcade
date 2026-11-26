import { api, API_URL } from '#lib/server/api.js';

export async function handle({ event, resolve }) {
	const result = event.cookies.get('session') ? await api(event.fetch, '/api/auth/me') : null;
	event.locals.user = result?.ok ? result.data.user : null;
	return resolve(event);
}

export async function handleFetch({ event, request, fetch }) {
	const token = event.cookies.get('session');
	if (token && request.url.startsWith(API_URL)) request.headers.set('Authorization', `Bearer ${token}`);
	return fetch(request);
}
