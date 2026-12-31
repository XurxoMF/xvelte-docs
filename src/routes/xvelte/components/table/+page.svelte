<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleSelection from "./example-selection.svelte";
	import selectionSource from "./example-selection.svelte?raw";
	import ExampleScroll from "./example-scroll.svelte";
	import scrollSource from "./example-scroll.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Table from "@xurxomf/xvelte/components/table";',
		'<\/script>'
	].join("\n");
	const parts = [
		{ name: "Root", tag: "table", note: m.table_root_note },
		{ name: "Caption", tag: "caption", note: m.table_caption_note },
		{ name: "Header", tag: "thead", note: m.table_header_note },
		{ name: "Body", tag: "tbody", note: m.table_body_note },
		{ name: "Footer", tag: "tfoot", note: m.table_footer_note },
		{ name: "Row", tag: "tr", note: m.table_row_note },
		{ name: "Head", tag: "th", note: m.table_head_note },
		{ name: "Cell", tag: "td", note: m.table_cell_note }
	];
</script>

<DocsArticle title="Table" description={m.table_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.table_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="selection">{m.table_selection()}</Typography.H3>
			<Typography.P>{m.table_selection_detail()}</Typography.P>
			<DocsExample source={selectionSource} filename="example-selection.svelte">
				<ExampleSelection />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="scroll">{m.table_scroll()}</Typography.H3>
			<Typography.P>{m.table_scroll_detail()}</Typography.P>
			<DocsExample source={scrollSource} filename="example-scroll.svelte">
				<ExampleScroll />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		{#each parts as { name, tag, note } (tag)}
			<section class="space-y-3">
				<Typography.H3 id={"part-" + tag}>{name}</Typography.H3>
				<Typography.P>{note()}</Typography.P>
				<DocsPropsTable
					labelledBy={"part-" + tag}
					native={{
						element: "<" + tag + ">",
						href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/" + tag + "#attributes"
					}}
					rows={[
						{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
						{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.table_prop_ref() },
					]}
				/>
			</section>
		{/each}
	</section>
</DocsArticle>
