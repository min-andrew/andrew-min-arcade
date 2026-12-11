import { error, json } from '@sveltejs/kit';
import type { TicketResponse } from '@min-andrew/arcade-core';
import { api } from '#lib/server/api.ts';
import type { RequestHandler } from './$types';

// The browser can't read its session cookie, so this server asks the API for a socket ticket
export const POST: RequestHandler = async ({ fetch }) => {
	const result = await api<TicketResponse>(fetch, '/api/realtime/tickets', { method: 'POST' });
	if (!result.ok) error(result.status, result.data.error);
	return json(result.data);
};
