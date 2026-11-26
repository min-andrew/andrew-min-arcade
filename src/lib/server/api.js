export const API_URL = process.env.API_URL ?? 'http://localhost:3000';

export async function api(fetch, path, { method = 'GET', body } = {}) {
	const response = await fetch(`${API_URL}${path}`, {
		method,
		headers: body ? { 'Content-Type': 'application/json' } : {},
		body: body ? JSON.stringify(body) : undefined
	});
	return { ok: response.ok, status: response.status, data: await response.json() };
}
