<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleOrdered from "./example-ordered.svelte";
	import orderedSource from "./example-ordered.svelte?raw";
	import ExampleNested from "./example-nested.svelte";
	import nestedSource from "./example-nested.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as List from "@xurxomf/xvelte/components/list";',
		'<\/script>'
	].join("\n");

	const liAttributes = {
		element: "<li>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/li#attributes"
	};
</script>

<DocsArticle title="List" description={m.list_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.list_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="ordered">{m.list_ordered()}</Typography.H3>
			<Typography.P>{m.list_ordered_detail()}</Typography.P>
			<DocsExample source={orderedSource} filename="example-ordered.svelte">
				<ExampleOrdered />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="nested">{m.list_nested()}</Typography.H3>
			<Typography.P>{m.list_nested_detail()}</Typography.P>
			<DocsExample source={nestedSource} filename="example-nested.svelte">
				<ExampleNested />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.list_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.list_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				rows={[
					{ name: "variant", type: '"unordered" | "ordered"', fallback: '"unordered"', description: m.list_prop_variant() },
					{ name: "spacing", type: '"default" | "compact" | "none"', fallback: '"default"', description: m.list_prop_spacing() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLOListElement | HTMLUListElement | null", fallback: "null", description: m.list_prop_ref() },
				]}
			/>
			<Typography.P>
				{m.list_native_attributes()}
				<Typography.Link href="https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ol#attributes">{"<ol>"}</Typography.Link>
				<Typography.Link href="https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ul#attributes">{"<ul>"}</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="item">Item</Typography.H3>
			<Typography.P>{m.list_item_note()}</Typography.P>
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
			<Typography.H3 id="root-variants">rootVariants</Typography.H3>
			<Typography.P>{m.list_root_variants()}</Typography.P>
		</section>
	</section>
</DocsArticle>
