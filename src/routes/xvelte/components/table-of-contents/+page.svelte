<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleDynamic from "./example-dynamic.svelte";
	import dynamicSource from "./example-dynamic.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as TableOfContents from "@xurxomf/xvelte/components/table-of-contents";',
		'\timport { UseToc } from "@xurxomf/xvelte/hooks/use-toc";',
		'<\/script>'
	].join("\n");

	const headingSource = [
		'type HeadingKind = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";',
		'',
		'type Heading = {',
		'	index: number;',
		'	ref: HTMLHeadingElement;',
		'	kind: HeadingKind;',
		'	id?: string;',
		'	level: number;',
		'	label: string;',
		'	active: boolean;',
		'	children: Heading[];',
		'};'
	].join("\n");

	const ulAttributes = {
		element: "<ul>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/ul#attributes"
	};
</script>

<DocsArticle title="Table of Contents" description={m.toc_description()}>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.toc_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="dynamic">{m.toc_dynamic()}</Typography.H3>
			<Typography.P>{m.toc_dynamic_detail()}</Typography.P>
			<DocsExample source={dynamicSource} filename="example-dynamic.svelte">
				<ExampleDynamic />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.toc_root_note()}</Typography.P>
			<Typography.P>{m.toc_nested_markup()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={ulAttributes}
				rows={[
					{ name: "toc", type: "Heading[]", fallback: "—", description: m.toc_prop_toc() },
					{ name: "isChild", type: "boolean", fallback: "false", description: m.toc_prop_is_child() },
					{ name: "ref", type: "HTMLUListElement | null", fallback: "null", description: m.toc_prop_list_ref() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="use-toc">UseToc</Typography.H3>
			<Typography.P>{m.toc_hook_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="use-toc"
				rows={[
					{ name: "ref", type: "HTMLElement | undefined", fallback: "undefined", description: m.toc_prop_container_ref() },
					{ name: "current", type: "Heading[]", fallback: "[]", description: m.toc_prop_current() },
					{ name: "destroy()", type: "() => void", fallback: "—", description: m.toc_method_destroy() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="heading-types">Heading / HeadingKind</Typography.H3>
			<Typography.P>{m.toc_heading_types_note()}</Typography.P>
			<DocsCodeBlock source={headingSource} language="typescript" />
		</section>
	</section>
</DocsArticle>
