<script lang="ts">
	import { page } from '$app/state';
	import { resolve } from '$app/paths';

	import type { User } from '@min-andrew/arcade-core';

	let { user }: { user: User | null } = $props();

	const links = [
		{ href: resolve('/'), label: 'Home' },
		{ href: resolve('/game'), label: 'Puzzle' },
		{ href: resolve('/2048'), label: '2048' },
		{ href: resolve('/games/battleship'), label: 'Battleship' },
		{ href: resolve('/games/liars-dice'), label: "Liar's Dice" },
		{ href: resolve('/about'), label: 'About' },
		{ href: resolve('/contact'), label: 'Contact' }
	];

	// Ignore a trailing slash so /about and /about/ both match
	const trim = (path: string): string => (path.length > 1 ? path.replace(/\/$/, '') : path);
	const currentPath = $derived(trim(page.url.pathname));
</script>

<header class="site-header">
	<div class="site-header-inner">
		<a class="site-title" href={resolve('/')}>
			Andrew's Arcade
		</a>
		<nav aria-label="Main">
			<ul class="nav-list">
				{#each links as link (link.href)}
					<li>
						<a
							class="nav-link"
							href={link.href}
							aria-current={currentPath === trim(link.href) ? 'page' : undefined}
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
		</nav>
		<div class="account">
			{#if user}
				<span class="account-name"><span class="visually-hidden">Logged in as</span> {user.name}</span>
				<form method="POST" action={resolve('/logout')}>
					<button class="account-link">Log out</button>
				</form>
			{:else}
				<a class="account-link" href={resolve('/login')}>Log in</a>
				<a class="account-link" href={resolve('/register')}>Register</a>
			{/if}
		</div>
	</div>
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 10;
		background-color: var(--color-page);
		border-bottom: 1px solid var(--color-line);
	}

	.site-header-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-md);
		max-width: 72rem;
		margin: 0 auto;
		padding: var(--space-sm) var(--space-md);
	}

	.site-title {
		display: flex;
		align-items: center;
		min-height: var(--tap);
		font-size: var(--text-lg);
		font-weight: 700;
		white-space: nowrap;
		color: var(--color-ink);
		text-decoration: none;
	}

	.nav-list {
		display: flex;
		gap: var(--space-xs);
		margin: 0;
		padding: 0;
		list-style: none;
	}

	.nav-link {
		position: relative;
		display: flex;
		align-items: center;
		min-height: var(--tap);
		min-width: var(--tap);
		padding: 0 var(--space-sm);
		border-radius: var(--radius);
		white-space: nowrap;
		color: var(--color-ink);
		text-decoration: none;
		transition: background-color 150ms ease;
	}

	.nav-link:hover {
		background-color: var(--color-surface);
	}

	/* Current page: bold accent text plus an underline bar */
	.nav-link[aria-current='page'] {
		font-weight: 700;
		color: var(--color-accent);
	}

	.nav-link[aria-current='page']::after {
		content: '';
		position: absolute;
		right: var(--space-sm);
		bottom: 6px;
		left: var(--space-sm);
		height: 3px;
		background-color: var(--color-accent);
	}

	.account {
		display: flex;
		align-items: center;
		gap: var(--space-xs);
	}

	.account-name {
		font-weight: 700;
		overflow-wrap: anywhere;
	}

	.account form {
		margin: 0;
	}

	.account-link {
		display: flex;
		align-items: center;
		min-height: var(--tap);
		padding: 0 var(--space-sm);
		border: 0;
		border-radius: var(--radius);
		background: none;
		font: inherit;
		white-space: nowrap;
		color: var(--color-accent);
		text-decoration: none;
		cursor: pointer;
	}

	/* Small screens: stack the title above the links */
	@media (max-width: 70rem) {
		.site-header {
			position: static;
		}

		.site-header-inner {
			flex-direction: column;
			align-items: stretch;
			gap: 0;
			padding: var(--space-xs) var(--space-sm);
		}

		.site-title {
			justify-content: center;
		}

		.nav-list {
			flex-wrap: wrap;
			justify-content: center;
		}

		.nav-link {
			padding: 0 var(--space-xs);
		}

		.account {
			justify-content: center;
		}
	}
</style>
