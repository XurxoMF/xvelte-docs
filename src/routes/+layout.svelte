<script lang="ts">
	import { ThemeManager, ThemeWatcher } from "@xurxomf/xvelte/theme";
	import type { LayoutProps } from "./$types";
	import "./layout.css";

	let { children }: LayoutProps = $props();
	const theme = new ThemeManager();
</script>

<ThemeWatcher manager={theme} />

<main class="mx-auto max-w-4xl px-6 py-12">
	{@render children()}
</main>
