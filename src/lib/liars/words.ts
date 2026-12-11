import type { Bid } from '@min-andrew/arcade-core';

const FACES = ['', 'one', 'two', 'three', 'four', 'five', 'six'];

export const faceName = (face: number, count = 2): string =>
	`${FACES[face]}${count === 1 ? '' : face === 6 ? 'es' : 's'}`;

export const describeBid = ({ quantity, face }: Bid): string => `${quantity} ${faceName(face, quantity)}`;
