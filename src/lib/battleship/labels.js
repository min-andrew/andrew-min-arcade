export const coordinate = (x, y) => `${'ABCDEFGHIJ'[x]}${y + 1}`;

export const playerName = (player) => player?.name ?? 'Waiting for a player';
