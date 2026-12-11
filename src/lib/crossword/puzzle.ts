// The mini crossword. '#' is a blocked square.
const rows = ['PASTA', 'L#T#B', 'AMINO', 'N#N#V', 'EAGLE'];

export interface Clue {
	number: number;
	text: string;
	answer: string;
}

export interface CrosswordCell {
	id: string;
	open: boolean;
	letter: string;
	number: number | null;
	label: string;
}

export const clues: { across: Clue[]; down: Clue[] } = {
	across: [
		{ number: 1, text: 'Spaghetti or penne, broadly', answer: 'PASTA' },
		{ number: 4, text: '___ acid, a building block of protein', answer: 'AMINO' },
		{ number: 5, text: 'Bird on the Great Seal of the United States', answer: 'EAGLE' }
	],
	down: [
		{ number: 1, text: 'Airport arrival', answer: 'PLANE' },
		{ number: 2, text: "A bee's defense", answer: 'STING' },
		{ number: 3, text: 'Overhead', answer: 'ABOVE' }
	]
};

const isOpen = (r: number, c: number): boolean => rows[r]?.[c] !== undefined && rows[r]?.[c] !== '#';

/**
 * Builds the grid once: each cell knows its letter, clue number (if any),
 * and the screen-reader label naming its row, column and words.
 */
function buildCells(): CrosswordCell[] {
	const cells: CrosswordCell[] = [];
	const acrossOf: Record<string, number | null | undefined> = {};
	const downOf: Record<string, number | null | undefined> = {};
	let next = 1;

	rows.forEach((row, r) => {
		[...row].forEach((letter, c) => {
			const open = isOpen(r, c);
			const startsAcross = open && !isOpen(r, c - 1) && isOpen(r, c + 1);
			const startsDown = open && !isOpen(r - 1, c) && isOpen(r + 1, c);
			const number = startsAcross || startsDown ? next++ : null;

			// A cell belongs to the across word started to its left, and the down word above it
			if (startsAcross) acrossOf[`${r},${c}`] = number;
			else if (open && isOpen(r, c - 1)) acrossOf[`${r},${c}`] = acrossOf[`${r},${c - 1}`];
			if (startsDown) downOf[`${r},${c}`] = number;
			else if (open && isOpen(r - 1, c)) downOf[`${r},${c}`] = downOf[`${r - 1},${c}`];

			const words = [
				acrossOf[`${r},${c}`] && `${acrossOf[`${r},${c}`]} Across`,
				downOf[`${r},${c}`] && `${downOf[`${r},${c}`]} Down`
			].filter(Boolean);

			cells.push({
				id: `${r}-${c}`,
				open,
				letter: open ? letter : '',
				number,
				label: open ? [`Row ${r + 1}, column ${c + 1}`, ...words].join(', ') : ''
			});
		});
	});
	return cells;
}

export const cells = buildCells();
