import type { ApiError } from '@min-andrew/arcade-core';

export const API_URL = process.env.API_URL ?? 'http://localhost:3000';

const UNAVAILABLE: ApiError = { error: 'The game server is waking up. Try again in a minute.' };

type ApiResult<T> =
	| { ok: true; status: number; data: T }
	| { ok: false; status: number; data: ApiError };

export async function api<T>(
	fetch: typeof globalThis.fetch,
	path: string,
	{ method = 'GET', body }: { method?: string; body?: unknown } = {}
): Promise<ApiResult<T>> {
	try {
		const response = await fetch(`${API_URL}${path}`, {
			method,
			headers: body ? { 'Content-Type': 'application/json' } : {},
			body: body ? JSON.stringify(body) : undefined
		});
		return response.ok
			? { ok: true, status: response.status, data: (await response.json()) as T }
			: { ok: false, status: response.status, data: (await response.json()) as ApiError };
	} catch {
		return { ok: false, status: 503, data: UNAVAILABLE };
	}
}
