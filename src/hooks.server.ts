import type { Handle, HandleFetch } from '@sveltejs/kit/hooks';
import type { MeResponse } from '@min-andrew/arcade-core';
import { api, API_URL } from '#lib/server/api.ts';

export const handle: Handle = async ({ event, resolve }) => {
	const result = event.cookies.get('session') ? await api<MeResponse>(event.fetch, '/api/auth/me') : null;
	event.locals.user = result?.ok ? result.data.user : null;
	return resolve(event);
};

export const handleFetch: HandleFetch = async ({ event, request, fetch }) => {
	const token = event.cookies.get('session');
	if (token && request.url.startsWith(API_URL)) request.headers.set('Authorization', `Bearer ${token}`);
	return fetch(request);
};
