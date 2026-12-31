<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleArticle from "./example-article.svelte";
	import articleSource from "./example-article.svelte?raw";
	import ExampleLoaded from "./example-loaded.svelte";
	import loadedSource from "./example-loaded.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Skeleton from "@xurxomf/xvelte/components/skeleton";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};
</script>

<DocsArticle title="Skeleton" description={m.skeleton_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.skeleton_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="article">{m.skeleton_article()}</Typography.H3>
			<Typography.P>{m.skeleton_article_detail()}</Typography.P>
			<DocsExample source={articleSource} filename="example-article.svelte">
				<ExampleArticle />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="loaded">{m.skeleton_loaded()}</Typography.H3>
			<Typography.P>{m.skeleton_loaded_detail()}</Typography.P>
			<DocsExample source={loadedSource} filename="example-loaded.svelte">
				<ExampleLoaded />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.skeleton_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
