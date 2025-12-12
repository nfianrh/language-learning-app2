<script lang="ts">
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<title>Aplikasi Belajar Bahasa</title>
	<link rel="icon" href={favicon} />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
</svelte:head>

<main class="app">
	{@render children?.()}
</main>

<style>
	:global(body) {
		margin: 0;
		padding: 0;
		font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
		background: #6A5ACD; /* Blue-purple (SlateBlue) */
		min-height: 100vh;
	}

	:global(*) {
		box-sizing: border-box;
	}

	.app {
		min-height: 100vh;
		padding: 20px;
	}

	:global(.btn) {
		padding: 12px 24px;
		border: none;
		border-radius: 8px;
		cursor: pointer;
		font-size: 16px;
		font-weight: 600;
		transition: all 0.2s ease;
		text-decoration: none;
		display: inline-block;
		text-align: center;
	}

	:global(.btn-primary) {
		background: #4CAF50;
		color: white;
	}

	:global(.btn-primary:hover) {
		background: #45a049;
		transform: translateY(-2px);
	}

	:global(.btn-secondary) {
		background: #f0f0f0;
		color: #333;
	}

	:global(.btn-secondary:hover) {
		background: #e0e0e0;
		transform: translateY(-2px);
	}

	:global(.btn-success) {
		background: #28a745;
		color: white;
	}

	:global(.btn-success:hover) {
		background: #218838;
		transform: translateY(-2px);
	}

	:global(.card) {
		background: white;
		border-radius: 12px;
		padding: 24px;
		box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
		margin-bottom: 20px;
	}

	:global(.container) {
		max-width: 800px;
		margin: 0 auto;
		padding: 0 20px;
	}
</style>
