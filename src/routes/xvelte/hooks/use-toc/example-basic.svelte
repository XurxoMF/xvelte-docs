<script lang="ts">
	import { onMount } from "svelte";
	import * as TableOfContents from "@xurxomf/xvelte/components/table-of-contents";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { UseToc } from "@xurxomf/xvelte/hooks/use-toc";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	const toc = new UseToc();
	let article: HTMLElement;

	onMount(() => {
		toc.ref = article;
		return () => toc.destroy();
	});
</script>

<div class="grid gap-4 sm:grid-cols-2">
	<nav aria-label={m.toc_example_nav()}>
		<TableOfContents.Root toc={toc.current} />
	</nav>
	<article bind:this={article}>
		<Typography.H3 id={id + "-prepare"}>{m.toc_prepare()}</Typography.H3>
		<Typography.H3 id={id + "-publish"}>{m.toc_publish()}</Typography.H3>
		<Typography.H4 id={id + "-check"}>{m.toc_check()}</Typography.H4>
	</article>
</div>
