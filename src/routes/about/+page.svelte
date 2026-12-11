<script lang="ts">
	import { asset } from '$app/paths';
</script>

<svelte:head>
	<title>About | Andrew's Arcade</title>
	<meta name="description" content="Andrew's experience and education." />
</svelte:head>

<div class="prose">
	<h1>About me</h1>
	<p>
		I'm Andrew, a software engineer who came to code by way of data and product work. I build
		frontend features in React and TypeScript, and I like the parts of engineering that make
		shipping calm and predictable.
	</p>
</div>

<img
	class="career-path"
	src={asset('images/career-path.svg')}
	alt="Career path diagram: data analysis, then product management, then software engineering."
	width="600"
	height="110"
/>

<section class="prose" aria-labelledby="experience-heading">
	<h2 id="experience-heading">Experience</h2>

	<article class="entry">
		<h3>Software Engineer, Alation</h3>
		<p class="entry-meta">Joined through Alation's acquisition of Numbers Station AI</p>
		<p>Builds features in a React and TypeScript frontend and handles release engineering for the team.</p>
	</article>

	<article class="entry">
		<h3>Product Manager</h3>
		<p>Turned user problems into scoped requirements and worked with engineers to ship them.</p>
	</article>

	<article class="entry">
		<h3>Senior Data Analyst</h3>
		<p>Built reports and analyses that helped teams decide what to build next.</p>
	</article>
</section>

<section class="prose" aria-labelledby="education-heading">
	<h2 id="education-heading">Education</h2>

	<article class="entry">
		<h3>Northeastern University</h3>
		<p class="entry-meta">Master of Science in Computer Science</p>
	</article>

	<article class="entry">
		<h3>University of Washington</h3>
		<p class="entry-meta">Software engineering bootcamp</p>
	</article>
</section>

<style>
	.career-path {
		display: block;
		max-width: 100%;
		height: auto;
		margin: var(--space-lg) 0;
	}

	/* Each job or school is grouped by a left rule */
	.entry {
		margin-bottom: var(--space-lg);
		padding-left: var(--space-md);
		border-left: 3px solid var(--color-line);
	}

	.entry h3 {
		margin-bottom: var(--space-xs);
	}

	.entry p:last-child {
		margin-bottom: 0;
	}

	.entry-meta {
		font-size: var(--text-sm);
		color: var(--color-ink-muted);
	}
</style>
