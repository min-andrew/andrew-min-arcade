import type { User } from '@min-andrew/arcade-core';

declare global {
	namespace App {
		interface Locals {
			user: User | null;
		}
	}
}
