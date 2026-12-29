<script lang="ts">
	import { onMount, type Snippet } from "svelte";
	import * as TableOfContents from "@xurxomf/xvelte/components/table-of-contents";
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import { UseToc } from "@xurxomf/xvelte/hooks/use-toc";
	import { m } from "#lib/paraglide/messages.js";

	let { title, description, showToc = false, children }: {
		title: string;
		description: string;
		showToc?: boolean;
		children: Snippet;
	} = $props();

	const headings = new UseToc();
	let article = $state<HTMLElement>();

	onMount(() => {
		if (!showToc) return;
		headings.ref = article;
		return () => headings.destroy();
	});
</script>

<svelte:head>
	<title>{title} · {m.site_title()}</title>
	<meta name="description" content={description} />
</svelte:head>

<div class={["grid items-start gap-8", showToc && "xl:grid-cols-[minmax(0,1fr)_12rem]"]}>
	<article bind:this={article} class="min-w-0 space-y-10">
		<header class="space-y-2" data-toc-ignore>
			<Typography.H1>{title}</Typography.H1>
			<Typography.Leading>{description}</Typography.Leading>
		</header>

		{@render children()}
	</article>

	{#if headings.current.length > 0}
		<nav aria-label={m.docs_on_this_page()} class="sticky top-24 hidden xl:block">
			<Typography.P>{m.docs_on_this_page()}</Typography.P>
			<TableOfContents.Root toc={headings.current} />
		</nav>
	{/if}
</div>
