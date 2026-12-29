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
	import ExampleCollapsed from "./example-collapsed.svelte";
	import collapsedSource from "./example-collapsed.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Breadcrumb from "@xurxomf/xvelte/components/breadcrumb";',
		'<\/script>'
	].join("\n");

	const navAttributes = {
		element: "<nav>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/nav#attributes"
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

	const spanAttributes = {
		element: "<span>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span#attributes"
	};
</script>

<DocsArticle title="Breadcrumb" description={m.breadcrumb_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.breadcrumb_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="separator">{m.breadcrumb_custom_separator()}</Typography.H3>
			<Typography.P>{m.breadcrumb_custom_separator_detail()}</Typography.P>
			<DocsExample source={separatorSource} filename="example-separator.svelte">
				<ExampleSeparator />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="collapsed">{m.breadcrumb_collapsed()}</Typography.H3>
			<Typography.P>{m.breadcrumb_collapsed_detail()}</Typography.P>
			<DocsExample source={collapsedSource} filename="example-collapsed.svelte">
				<ExampleCollapsed />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.breadcrumb_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.breadcrumb_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={navAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.breadcrumb_prop_ref_nav() },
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
					{ name: "ref", type: "HTMLOListElement | null", fallback: "null", description: m.breadcrumb_prop_ref_ol() },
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
					{ name: "ref", type: "HTMLLIElement | null", fallback: "null", description: m.breadcrumb_prop_ref_li() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="link">Link</Typography.H3>
			<DocsPropsTable
				labelledBy="link"
				native={aAttributes}
				rows={[
					{ name: "child", type: 'LinkProps["child"]', fallback: "undefined", description: m.breadcrumb_prop_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.breadcrumb_prop_ref_a() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="page">Page</Typography.H3>
			<Typography.P>{m.breadcrumb_page_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="page"
				native={spanAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLSpanElement | null", fallback: "null", description: m.docs_ref_span() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="separator">Separator</Typography.H3>
			<DocsPropsTable
				labelledBy="separator"
				native={liAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.breadcrumb_prop_separator() },
					{ name: "ref", type: "HTMLLIElement | null", fallback: "null", description: m.breadcrumb_prop_ref_li() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="ellipsis">Ellipsis</Typography.H3>
			<Typography.P>{m.breadcrumb_ellipsis_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="ellipsis"
				native={spanAttributes}
				rows={[
					{ name: "ref", type: "HTMLSpanElement | null", fallback: "null", description: m.docs_ref_span() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
