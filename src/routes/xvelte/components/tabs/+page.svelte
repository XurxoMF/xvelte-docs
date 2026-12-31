<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleManual from "./example-manual.svelte";
	import manualSource from "./example-manual.svelte?raw";
	import ExampleVertical from "./example-vertical.svelte";
	import verticalSource from "./example-vertical.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Tabs from "@xurxomf/xvelte/components/tabs";',
		'<\/script>'
	].join("\n");

	const listVariantsSource = [
		'import { listVariants } from "@xurxomf/xvelte/components/tabs";',
		'',
		'const classes = listVariants({ variant: "line" });'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const buttonAttributes = {
		element: "<button>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#attributes"
	};
</script>

<DocsArticle title="Tabs" description={m.tabs_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.tabs_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="manual">{m.tabs_manual()}</Typography.H3>
			<Typography.P>{m.tabs_manual_detail()}</Typography.P>
			<DocsExample source={manualSource} filename="example-manual.svelte">
				<ExampleManual />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="vertical">{m.tabs_vertical()}</Typography.H3>
			<Typography.P>{m.tabs_vertical_detail()}</Typography.P>
			<DocsExample source={verticalSource} filename="example-vertical.svelte">
				<ExampleVertical />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.tabs_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "value", type: "string", fallback: '""', description: m.tabs_prop_value() },
					{ name: "onValueChange", type: "(value: string) => void", fallback: "undefined", description: m.tabs_prop_value_change() },
					{ name: "orientation", type: '"horizontal" | "vertical"', fallback: '"horizontal"', description: m.tabs_prop_orientation() },
					{ name: "activationMode", type: '"automatic" | "manual"', fallback: '"automatic"', description: m.tabs_prop_activation_mode() },
					{ name: "loop", type: "boolean", fallback: "true", description: m.tabs_prop_loop() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.tabs_prop_disabled() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="list">List</Typography.H3>
			<Typography.P>{m.tabs_list_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="list"
				native={divAttributes}
				rows={[
					{ name: "variant", type: "ListVariants", fallback: '"default"', description: m.tabs_prop_variant() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="trigger">Trigger</Typography.H3>
			<Typography.P>{m.tabs_trigger_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="trigger"
				native={buttonAttributes}
				rows={[
					{ name: "value", type: "string", fallback: "—", description: m.tabs_prop_trigger_value() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="content">Content</Typography.H3>
			<Typography.P>{m.tabs_content_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="content"
				native={divAttributes}
				rows={[
					{ name: "value", type: "string", fallback: "—", description: m.tabs_prop_content_value() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="list-variants">listVariants</Typography.H3>
			<Typography.P>{m.tabs_list_variants_note()}</Typography.P>
			<DocsCodeBlock source={listVariantsSource} language="typescript" />
		</section>
	</section>
</DocsArticle>
