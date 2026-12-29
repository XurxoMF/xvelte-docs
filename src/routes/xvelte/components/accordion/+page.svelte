<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleMultiple from "./example-multiple.svelte";
	import multipleSource from "./example-multiple.svelte?raw";
	import ExampleDisabled from "./example-disabled.svelte";
	import disabledSource from "./example-disabled.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Accordion from "@xurxomf/xvelte/components/accordion";',
		'<\/script>'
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

<DocsArticle title="Accordion" description={m.accordion_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.accordion_structure()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="multiple">{m.accordion_multiple()}</Typography.H3>
			<Typography.P>{m.accordion_multiple_detail()}</Typography.P>
			<DocsExample source={multipleSource} filename="example-multiple.svelte">
				<ExampleMultiple />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="disabled">{m.accordion_disabled()}</Typography.H3>
			<Typography.P>{m.accordion_disabled_detail()}</Typography.P>
			<DocsExample source={disabledSource} filename="example-disabled.svelte">
				<ExampleDisabled />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.accordion_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "type", type: '"single" | "multiple"', fallback: "—", description: m.accordion_prop_type() },
					{ name: "value", type: "string | string[]", fallback: '"" / []', description: m.accordion_prop_value() },
					{ name: "onValueChange", type: "((value: string) => void) | ((value: string[]) => void)", fallback: "undefined", description: m.accordion_prop_change() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.accordion_prop_root_disabled() },
					{ name: "loop", type: "boolean", fallback: "true", description: m.accordion_prop_loop() },
					{ name: "orientation", type: '"vertical" | "horizontal"', fallback: '"vertical"', description: m.accordion_prop_orientation() },
					{ name: "child", type: 'RootProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="item">Item</Typography.H3>
			<DocsPropsTable
				labelledBy="item"
				native={divAttributes}
				rows={[
					{ name: "value", type: "string", fallback: "—", description: m.accordion_prop_item_value() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.accordion_prop_item_disabled() },
					{ name: "child", type: 'ItemProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="trigger">Trigger</Typography.H3>
			<DocsPropsTable
				labelledBy="trigger"
				native={buttonAttributes}
				rows={[
					{ name: "level", type: "1 | 2 | 3 | 4 | 5 | 6", fallback: "3", description: m.docs_heading_level() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLButtonElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="content">Content</Typography.H3>
			<DocsPropsTable
				labelledBy="content"
				native={divAttributes}
				rows={[
					{ name: "forceMount", type: "boolean", fallback: "false", description: m.accordion_prop_force_mount() },
					{ name: "hiddenUntilFound", type: "boolean", fallback: "false", description: m.accordion_prop_hidden() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
