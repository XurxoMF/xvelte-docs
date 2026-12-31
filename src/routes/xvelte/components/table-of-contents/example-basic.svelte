<script lang="ts">
	import { onMount } from "svelte";
	import { UseToc } from "@xurxomf/xvelte/hooks/use-toc";
	import * as TableOfContents from "@xurxomf/xvelte/components/table-of-contents";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { m } from "#lib/paraglide/messages.js";

	const id = $props.id();
	const headings = new UseToc();
	let article = $state<HTMLElement>();

	onMount(() => {
		headings.ref = article;
		return () => headings.destroy();
	});
</script>

<div class="grid gap-4 sm:grid-cols-2">
	<nav aria-label={m.toc_example_nav()}>
		<TableOfContents.Root toc={headings.current} />
	</nav>
	<article bind:this={article} class="h-40 space-y-4 overflow-y-auto">
		<section class="min-h-36 space-y-2">
			<Typography.H3 id={id + "-prepare"}>{m.toc_prepare()}</Typography.H3>
			<Typography.P>{m.toc_prepare_body()}</Typography.P>
		</section>
		<section class="min-h-36 space-y-2">
			<Typography.H3 id={id + "-publish"}>{m.toc_publish()}</Typography.H3>
			<Typography.P>{m.toc_publish_body()}</Typography.P>
			<Typography.H4 id={id + "-check"}>{m.toc_check()}</Typography.H4>
			<Typography.P>{m.toc_check_body()}</Typography.P>
		</section>
	</article>
</div>
