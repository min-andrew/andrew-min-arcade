import type { ClientMessage, RoomState, ServerMessage, TicketResponse } from '@min-andrew/arcade-core';

const MAX_DELAY_MS = 10_000;

/** One player's live connection to a room. If it drops, it keeps trying to reconnect. */
export class RoomConnection {
	state = $state.raw<RoomState | null>(null);
	status = $state<'connecting' | 'open' | 'reconnecting' | 'closed'>('connecting');
	error = $state<string | null>(null);

	private roomId: string;
	private socketUrl: string;
	private socket: WebSocket | null = null;
	private attempts = 0;
	private retryTimer: ReturnType<typeof setTimeout> | undefined;

	constructor(roomId: string, socketUrl: string) {
		this.roomId = roomId;
		this.socketUrl = socketUrl;
	}

	start(): void {
		window.addEventListener('offline', this.retryLater);
		window.addEventListener('online', this.connect);
		this.connect();
	}

	stop(): void {
		window.removeEventListener('offline', this.retryLater);
		window.removeEventListener('online', this.connect);
		this.drop();
		this.status = 'closed';
	}

	send(message: ClientMessage): void {
		if (this.status !== 'open') return;
		this.error = null;
		this.socket?.send(JSON.stringify(message));
	}

	/** Opens a socket with a new ticket, since each ticket works only once */
	private connect = (): void => {
		this.drop();
		const socket = new WebSocket(this.socketUrl);
		this.socket = socket;
		socket.onclose = this.retryLater;
		socket.onmessage = (event: MessageEvent<string>) => this.receive(JSON.parse(event.data));
		socket.onopen = async () => {
			const ticket = await this.getTicket();
			const join: ClientMessage = { type: 'join', payload: { ticket: ticket ?? '', roomId: this.roomId } };
			if (ticket && this.socket === socket) socket.send(JSON.stringify(join));
		};
	};

	private async getTicket(): Promise<string | null> {
		try {
			const response = await fetch('/games/liars-dice/ticket', { method: 'POST' });
			if (response.status === 401) this.giveUp('Log in again to keep playing.');
			else if (!response.ok) this.retryLater();
			else return ((await response.json()) as TicketResponse).ticket;
		} catch {
			this.retryLater();
		}
		return null;
	}

	private receive(message: ServerMessage): void {
		switch (message.type) {
			case 'state':
				this.state = message.payload;
				this.status = 'open';
				this.error = null;
				this.attempts = 0;
				return;
			case 'error': {
				const { code, message: reason } = message.payload;
				if (code === 'not_member' || code === 'not_found') this.giveUp(reason);
				else if (code === 'unauthorized') this.retryLater();
				else this.error = reason;
				return;
			}
			default:
				// A new ServerMessage that isn't handled above fails to compile here
				message satisfies never;
		}
	}

	private retryLater = (): void => {
		if (this.state?.room.status === 'finished') return this.stop();
		this.drop();
		this.status = 'reconnecting';
		this.retryTimer = setTimeout(this.connect, Math.min(1000 * 2 ** this.attempts, MAX_DELAY_MS));
		this.attempts += 1;
	};

	private giveUp(reason: string): void {
		this.stop();
		this.error = reason;
	}

	private drop(): void {
		clearTimeout(this.retryTimer);
		if (this.socket) this.socket.onclose = null;
		this.socket?.close();
		this.socket = null;
	}
}
