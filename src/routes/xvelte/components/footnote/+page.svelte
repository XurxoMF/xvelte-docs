<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleRepeated from "./example-repeated.svelte";
	import repeatedSource from "./example-repeated.svelte?raw";
	import ExampleMarkers from "./example-markers.svelte";
	import markersSource from "./example-markers.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Footnote from "@xurxomf/xvelte/components/footnote";',
		'<\/script>'
	].join("\n");

	const sectionAttributes = {
		element: "<section>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/section#attributes"
	};

	const olAttributes = {
		element: "<ol>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ol#attributes"
	};

	const liAttributes = {
		element: "<li>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/li#attributes"
	};

	const aAttributes = {
		element: "<a>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#attributes"
	};
</script>

<DocsArticle title="Footnote" description={m.footnote_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.footnote_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="repeated">{m.footnote_repeated()}</Typography.H3>
			<Typography.P>{m.footnote_repeated_detail()}</Typography.P>
			<DocsExample source={repeatedSource} filename="example-repeated.svelte">
				<ExampleRepeated />
			</DocsExample>
		</section>
		<section class="space-y-3">
			<Typography.H3 id="markers">{m.footnote_markers()}</Typography.H3>
			<Typography.P>{m.footnote_markers_detail()}</Typography.P>
			<DocsExample source={markersSource} filename="example-markers.svelte">
				<ExampleMarkers />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.footnote_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.footnote_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={sectionAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.footnote_ref_section() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="list">List</Typography.H3>
			<DocsPropsTable
				labelledBy="list"
				native={olAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLOListElement | null", fallback: "null", description: m.footnote_ref_list() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="item">Item</Typography.H3>
			<Typography.P>{m.footnote_item_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="item"
				native={liAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLLIElement | null", fallback: "null", description: m.footnote_ref_item() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="reference">Reference</Typography.H3>
			<Typography.P>{m.footnote_reference_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="reference"
				native={aAttributes}
				rows={[
					{ name: "href", type: "string", fallback: "—", description: m.footnote_prop_href() },
					{ name: "number", type: "number", fallback: "—", description: m.footnote_prop_number() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.footnote_prop_reference_marker() },
					{ name: "ref", type: "HTMLAnchorElement | null", fallback: "null", description: m.footnote_ref_anchor() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="back-reference">BackReference</Typography.H3>
			<Typography.P>{m.footnote_back_reference_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="back-reference"
				native={aAttributes}
				rows={[
					{ name: "href", type: "string", fallback: "—", description: m.footnote_prop_back_href() },
					{ name: "number", type: "number", fallback: "—", description: m.footnote_prop_back_number() },
					{ name: "occurrence", type: "number", fallback: "1", description: m.footnote_prop_occurrence() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.footnote_prop_back_marker() },
					{ name: "ref", type: "HTMLAnchorElement | null", fallback: "null", description: m.footnote_ref_anchor() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
