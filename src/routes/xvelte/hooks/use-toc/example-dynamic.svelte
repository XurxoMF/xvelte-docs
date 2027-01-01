<script lang="ts">
	import { onMount } from "svelte";
	import * as Button from "@xurxomf/xvelte/components/button";
	import * as TableOfContents from "@xurxomf/xvelte/components/table-of-contents";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { UseToc } from "@xurxomf/xvelte/hooks/use-toc";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	const toc = new UseToc();
	let advanced = $state(false);
	let article: HTMLElement;

	onMount(() => {
		toc.ref = article;
		return () => toc.destroy();
	});
</script>

<div class="space-y-3">
	<Button.Root variant="outline" aria-expanded={advanced} onclick={() => (advanced = !advanced)}>
		{advanced ? m.toc_hide_advanced() : m.toc_show_advanced()}
	</Button.Root>
	<div class="grid gap-4 sm:grid-cols-2">
		<nav aria-label={m.toc_dynamic_nav()}>
			<TableOfContents.Root toc={toc.current} />
		</nav>
		<article bind:this={article}>
			<Typography.H3 id={id + "-settings"}>{m.toc_settings()}</Typography.H3>
			{#if advanced}
				<Typography.H4 id={id + "-advanced"}>{m.toc_advanced()}</Typography.H4>
			{/if}
			<section data-toc-ignore>
				<Typography.H4>{m.toc_ignored()}</Typography.H4>
			</section>
		</article>
	</div>
</div>
