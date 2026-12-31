<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleCompact from "./example-compact.svelte";
	import compactSource from "./example-compact.svelte?raw";
	import ExampleRange from "./example-range.svelte";
	import rangeSource from "./example-range.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Pagination from "@xurxomf/xvelte/components/pagination";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const ulAttributes = {
		element: "<ul>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ul#attributes"
	};

	const liAttributes = {
		element: "<li>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/li#attributes"
	};

	const buttonAttributes = {
		element: "<button>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#attributes"
	};

	const spanAttributes = {
		element: "<span>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span#attributes"
	};
</script>

<DocsArticle title="Pagination" description={m.pagination_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.pagination_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="compact">{m.pagination_compact()}</Typography.H3>
			<Typography.P>{m.pagination_compact_detail()}</Typography.P>
			<DocsExample source={compactSource} filename="example-compact.svelte">
				<ExampleCompact />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="range">{m.pagination_range()}</Typography.H3>
			<Typography.P>{m.pagination_range_detail()}</Typography.P>
			<DocsExample source={rangeSource} filename="example-range.svelte">
				<ExampleRange />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.pagination_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.pagination_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "count", type: "number", fallback: "—", description: m.pagination_prop_count() },
					{ name: "perPage", type: "number", fallback: "10", description: m.pagination_prop_per_page() },
					{ name: "page", type: "number", fallback: "1", description: m.pagination_prop_page() },
					{ name: "siblingCount", type: "number", fallback: "1", description: m.pagination_prop_siblings() },
					{ name: "onPageChange", type: "(page: number) => void", fallback: "undefined", description: m.pagination_prop_change() },
					{ name: "orientation", type: '"horizontal" | "vertical"', fallback: '"horizontal"', description: m.pagination_prop_orientation() },
					{ name: "loop", type: "boolean", fallback: "false", description: m.context_menu_prop_loop() },
					{ name: "children", type: 'RootProps["children"]', fallback: "undefined", description: m.pagination_prop_children() },
					{ name: "child", type: 'RootProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
			<Typography.P>
				{m.pagination_bits_options()}
				<Typography.Link href="https://bits-ui.com/docs/components/pagination#api-reference">Bits UI Pagination</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="content">Content</Typography.H3>
			<DocsPropsTable
				labelledBy="content"
				native={ulAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.navigation_menu_prop_list_ref() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="item">Item</Typography.H3>
			<DocsPropsTable
				labelledBy="item"
				native={liAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.footnote_ref_item() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="link">Link</Typography.H3>
			<Typography.P>{m.pagination_link_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="link"
				native={buttonAttributes}
				rows={[
					{ name: "page", type: 'LinkProps["page"]', fallback: "—", description: m.pagination_prop_link_page() },
					{ name: "isActive", type: "boolean | undefined", fallback: "—", description: m.pagination_prop_active() },
					{ name: "children", type: "Snippet", fallback: "—", description: m.pagination_prop_link_children() },
					{ name: "child", type: 'LinkProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="previous-next">Previous / Next</Typography.H3>
			<Typography.P>{m.pagination_controls_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="previous-next"
				native={buttonAttributes}
				rows={[
					{ name: "child", type: 'PreviousProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="ellipsis">Ellipsis</Typography.H3>
			<Typography.P>{m.pagination_ellipsis_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="ellipsis"
				native={spanAttributes}
				rows={[
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_span() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
