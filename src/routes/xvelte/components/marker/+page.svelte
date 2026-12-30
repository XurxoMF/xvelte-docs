<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleSeparator from "./example-separator.svelte";
	import separatorSource from "./example-separator.svelte?raw";
	import ExampleLink from "./example-link.svelte";
	import linkSource from "./example-link.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Marker from "@xurxomf/xvelte/components/marker";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const spanAttributes = {
		element: "<span>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span#attributes"
	};
</script>

<DocsArticle title="Marker" description={m.marker_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.marker_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="separator">{m.marker_separator()}</Typography.H3>
			<Typography.P>{m.marker_separator_detail()}</Typography.P>
			<DocsExample source={separatorSource} filename="example-separator.svelte">
				<ExampleSeparator />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="link">{m.marker_link()}</Typography.H3>
			<Typography.P>{m.marker_link_detail()}</Typography.P>
			<DocsExample source={linkSource} filename="example-link.svelte">
				<ExampleLink />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.marker_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.marker_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "variant", type: '"default" | "separator" | "border"', fallback: '"default"', description: m.marker_prop_variant() },
					{ name: "child", type: 'RootProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.marker_prop_ref() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="parts">Icon / Content</Typography.H3>
			<Typography.P>{m.marker_parts_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="parts"
				native={spanAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLSpanElement | null", fallback: "null", description: m.docs_ref_span() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="root-variants">rootVariants</Typography.H3>
			<Typography.P>{m.marker_root_variants()}</Typography.P>
		</section>
	</section>
</DocsArticle>
