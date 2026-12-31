<script lang="ts">
	import { onMount } from "svelte";
	import { UseToc } from "@xurxomf/xvelte/hooks/use-toc";
	import * as TableOfContents from "@xurxomf/xvelte/components/table-of-contents";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import * as Button from "@xurxomf/xvelte/components/button";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	const headings = new UseToc();
	let article = $state<HTMLElement>();
	let advanced = $state(false);

	onMount(() => {
		headings.ref = article;
		return () => headings.destroy();
	});
</script>

<div class="space-y-4">
	<Button.Root variant="outline" aria-expanded={advanced} onclick={() => (advanced = !advanced)}>
		{advanced ? m.toc_hide_advanced() : m.toc_show_advanced()}
	</Button.Root>
	<div class="grid gap-4 sm:grid-cols-2">
		<nav aria-label={m.toc_dynamic_nav()}>
			<TableOfContents.Root toc={headings.current} />
		</nav>
		<article bind:this={article} class="space-y-3">
			<Typography.H3 id={id + "-settings"}>{m.toc_settings()}</Typography.H3>
			{#if advanced}
				<Typography.H4 id={id + "-advanced"}>{m.toc_advanced()}</Typography.H4>
			{/if}
			<section data-toc-ignore>
				<Typography.H4>{m.toc_ignored()}</Typography.H4>
				<Typography.P>{m.toc_ignored_body()}</Typography.P>
			</section>
		</article>
	</div>
</div>
