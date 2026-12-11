import type { PlayerSummary } from '@min-andrew/arcade-core';

export const coordinate = (x: number, y: number): string => `${'ABCDEFGHIJ'[x]}${y + 1}`;

export const playerName = (player: PlayerSummary | undefined): string => player?.name ?? 'Waiting for a player';
