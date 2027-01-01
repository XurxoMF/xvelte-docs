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
	import ExampleVertical from "./example-vertical.svelte";
	import verticalSource from "./example-vertical.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as ToggleGroup from "@xurxomf/xvelte/components/toggle-group";',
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

<DocsArticle title="Toggle Group" description={m.toggle_group_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.toggle_group_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="multiple">{m.toggle_group_multiple()}</Typography.H3>
			<Typography.P>{m.toggle_group_multiple_detail()}</Typography.P>
			<DocsExample source={multipleSource} filename="example-multiple.svelte">
				<ExampleMultiple />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="vertical">{m.toggle_group_vertical()}</Typography.H3>
			<Typography.P>{m.toggle_group_vertical_detail()}</Typography.P>
			<DocsExample source={verticalSource} filename="example-vertical.svelte">
				<ExampleVertical />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.toggle_group_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "type", type: '"single" | "multiple"', fallback: "—", description: m.toggle_group_prop_type() },
					{ name: "value", type: "string | string[]", fallback: '"" / []', description: m.toggle_group_prop_value() },
					{ name: "onValueChange", type: 'RootProps["onValueChange"]', fallback: "undefined", description: m.toggle_group_prop_change() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.toggle_group_prop_disabled() },
					{ name: "orientation", type: '"horizontal" | "vertical"', fallback: '"horizontal"', description: m.toggle_group_prop_orientation() },
					{ name: "loop", type: "boolean", fallback: "true", description: m.toggle_group_prop_loop() },
					{ name: "rovingFocus", type: "boolean", fallback: "true", description: m.toggle_group_prop_roving() },
					{ name: "variant", type: "ToggleVariants", fallback: '"default"', description: m.toggle_group_prop_variant() },
					{ name: "size", type: "ToggleSizes", fallback: '"default"', description: m.toggle_group_prop_size() },
					{ name: "spacing", type: "number", fallback: "0", description: m.toggle_group_prop_spacing() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="item">Item</Typography.H3>
			<Typography.P>{m.toggle_group_item_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="item"
				native={buttonAttributes}
				rows={[
					{ name: "value", type: "string", fallback: "—", description: m.toggle_group_prop_item_value() },
					{ name: "variant", type: "ToggleVariants", fallback: "—", description: m.toggle_group_prop_item_variant() },
					{ name: "size", type: "ToggleSizes", fallback: "—", description: m.toggle_group_prop_item_size() },
					{ name: "children", type: 'ItemProps["children"]', fallback: "undefined", description: m.toggle_prop_children() },
					{ name: "child", type: 'ItemProps["child"]', fallback: "undefined", description: m.toggle_prop_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="context">getToggleGroupContext / setToggleGroupContext</Typography.H3>
			<Typography.P>{m.toggle_group_context_note()}</Typography.P>
		</section>
	</section>
</DocsArticle>
