export const API_URL = process.env.API_URL ?? 'http://localhost:3000';

const UNAVAILABLE = { error: 'The game server is waking up. Try again in a minute.' };

export async function api(fetch, path, { method = 'GET', body } = {}) {
	try {
		const response = await fetch(`${API_URL}${path}`, {
			method,
			headers: body ? { 'Content-Type': 'application/json' } : {},
			body: body ? JSON.stringify(body) : undefined
		});
		return { ok: response.ok, status: response.status, data: await response.json() };
	} catch {
		return { ok: false, status: 503, data: UNAVAILABLE };
	}
}
