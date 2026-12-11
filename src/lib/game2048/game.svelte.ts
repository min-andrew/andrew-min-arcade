import { createBoard, moveWithPoints, spawn, canMove, hasMoves, type Direction } from '@min-andrew/arcade-core';

const WINNING_TILE = 2048;

function startingBoard() {
	return spawn(spawn(createBoard()));
}

/**
 * Shared 2048 state. All the rules live in @min-andrew/arcade-core;
 * this class only remembers the board and score between moves.
 */
class Game {
	board = $state(startingBoard());
	score = $state(0);
	bestScore = $state(0);
	keepPlaying = $state(false);

	hasWon = $derived(this.board.some((row) => row.some((value) => value >= WINNING_TILE)));
	isOver = $derived(!hasMoves(this.board));
	showWin = $derived(this.hasWon && !this.keepPlaying);

	/** Read aloud by screen readers whenever it changes. */
	announcement = $derived(
		this.isOver
			? `Game over. Final score ${this.score}.`
			: this.showWin
				? `You made ${WINNING_TILE}! Score ${this.score}.`
				: `Score ${this.score}`
	);

	move(direction: Direction): void {
		if (this.isOver || this.showWin) return;
		// A move that changes nothing is not a move: no score, no new tile
		if (!canMove(this.board, direction)) return;

		const { board, points } = moveWithPoints(this.board, direction);
		this.board = spawn(board);
		this.score += points;
		this.bestScore = Math.max(this.bestScore, this.score);
	}

	continuePlaying(): void {
		this.keepPlaying = true;
	}

	newGame(): void {
		this.board = startingBoard();
		this.score = 0;
		this.keepPlaying = false;
	}
}

export const game = new Game();
