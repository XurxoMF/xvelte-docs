<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleDates from "./example-dates.svelte";
	import datesSource from "./example-dates.svelte?raw";
	import ExampleMarkers from "./example-markers.svelte";
	import markersSource from "./example-markers.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Timeline from "@xurxomf/xvelte/components/timeline";',
		'<\/script>'
	].join("\n");
	const parts = [
		{ name: "Root", tag: "div", note: m.timeline_root_note },
		{ name: "Item", tag: "div", note: m.timeline_item_note },
		{ name: "Separator", tag: "div", note: m.timeline_separator_note },
		{ name: "Content", tag: "div", note: m.timeline_content_note },
		{ name: "Date", tag: "p", note: m.timeline_date_note },
		{ name: "Title", tag: "h3", note: m.timeline_title_note },
		{ name: "Description", tag: "p", note: m.timeline_description_note }
	];
</script>

<DocsArticle title="Timeline" description={m.timeline_description()} showToc>
	<div data-toc-ignore>
		<DocsExample source={basicSource} filename="example-basic.svelte">
			<ExampleBasic />
		</DocsExample>
	</div>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.timeline_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="dates">{m.timeline_dates()}</Typography.H3>
			<Typography.P>{m.timeline_dates_detail()}</Typography.P>
			<div data-toc-ignore>
				<DocsExample source={datesSource} filename="example-dates.svelte">
					<ExampleDates />
				</DocsExample>
			</div>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="markers">{m.timeline_markers()}</Typography.H3>
			<Typography.P>{m.timeline_markers_detail()}</Typography.P>
			<div data-toc-ignore>
				<DocsExample source={markersSource} filename="example-markers.svelte">
					<ExampleMarkers />
				</DocsExample>
			</div>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		{#each parts as { name, tag, note } (name)}
			{@const id = "part-" + name.toLowerCase()}
			<section class="space-y-3">
				<Typography.H3 {id}>{name}</Typography.H3>
				<Typography.P>{note()}</Typography.P>
				<DocsPropsTable
					labelledBy={id}
					native={{
						element: "<" + tag + ">",
						href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/" +
							(tag === "h3" ? "Heading_Elements" : tag) + "#attributes"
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
