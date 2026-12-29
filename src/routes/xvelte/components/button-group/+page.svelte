<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleVariants from "./example-variants.svelte";
	import variantsSource from "./example-variants.svelte?raw";
	import ExampleVertical from "./example-vertical.svelte";
	import verticalSource from "./example-vertical.svelte?raw";
	import ExampleText from "./example-text.svelte";
	import textSource from "./example-text.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as ButtonGroup from "@xurxomf/xvelte/components/button-group";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};
</script>

<DocsArticle title="Button Group" description={m.button_group_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.button_group_setup()}</Typography.P>
		<Typography.P>{m.button_group_selection()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="variants">{m.button_group_variants()}</Typography.H3>
			<Typography.P>{m.button_group_variants_detail()}</Typography.P>
			<DocsExample source={variantsSource} filename="example-variants.svelte">
				<ExampleVariants />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="vertical">{m.button_group_vertical()}</Typography.H3>
			<Typography.P>{m.button_group_vertical_detail()}</Typography.P>
			<DocsExample source={verticalSource} filename="example-vertical.svelte">
				<ExampleVertical />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="text">{m.button_group_text()}</Typography.H3>
			<Typography.P>{m.button_group_text_detail()}</Typography.P>
			<DocsExample source={textSource} filename="example-text.svelte">
				<ExampleText />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.button_group_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.button_group_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "orientation", type: "RootOrientations", fallback: '"horizontal"', description: m.button_group_prop_orientation() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="text">Text</Typography.H3>
			<DocsPropsTable
				labelledBy="text"
				native={divAttributes}
				rows={[
					{ name: "child", type: 'TextProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.button_group_prop_text_ref() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="separator">Separator</Typography.H3>
			<DocsPropsTable
				labelledBy="separator"
				native={divAttributes}
				rows={[
					{ name: "orientation", type: '"horizontal" | "vertical"', fallback: '"vertical"', description: m.button_group_prop_separator_orientation() },
					{ name: "decorative", type: "boolean", fallback: "false", description: m.button_group_prop_separator_decorative() },
					{ name: "child", type: 'SeparatorProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="rootvariants">rootVariants</Typography.H3>
			<Typography.P>{m.button_group_helper()}</Typography.P>
		</section>
	</section>
</DocsArticle>
