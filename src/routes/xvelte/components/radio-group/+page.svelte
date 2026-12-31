<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleHorizontal from "./example-horizontal.svelte";
	import horizontalSource from "./example-horizontal.svelte?raw";
	import ExampleForm from "./example-form.svelte";
	import formSource from "./example-form.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as RadioGroup from "@xurxomf/xvelte/components/radio-group";',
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

<DocsArticle title="Radio Group" description={m.radio_group_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.radio_group_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="horizontal">{m.radio_group_horizontal()}</Typography.H3>
			<Typography.P>{m.radio_group_horizontal_detail()}</Typography.P>
			<DocsExample source={horizontalSource} filename="example-horizontal.svelte">
				<ExampleHorizontal />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="form">{m.radio_group_form()}</Typography.H3>
			<Typography.P>{m.radio_group_form_detail()}</Typography.P>
			<DocsExample source={formSource} filename="example-form.svelte">
				<ExampleForm />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.radio_group_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "value", type: "string", fallback: "\"\"", description: m.radio_group_prop_value() },
					{ name: "onValueChange", type: "(value: string) => void", fallback: "undefined", description: m.radio_group_prop_change() },
					{ name: "orientation", type: "\"vertical\" | \"horizontal\"", fallback: "\"vertical\"", description: m.radio_group_prop_orientation() },
					{ name: "loop", type: "boolean", fallback: "true", description: m.radio_group_prop_loop() },
					{ name: "name", type: "string", fallback: "undefined", description: m.radio_group_prop_name() },
					{ name: "required", type: "boolean", fallback: "false", description: m.radio_group_prop_required() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.radio_group_prop_disabled() },
					{ name: "readonly", type: "boolean", fallback: "false", description: m.radio_group_prop_readonly() },
					{ name: "autocomplete", type: "HTMLInputAttributes[\"autocomplete\"]", fallback: "\"off\"", description: m.radio_group_prop_autocomplete() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="item">Item</Typography.H3>
			<Typography.P>{m.radio_group_item_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="item"
				native={buttonAttributes}
				rows={[
					{ name: "value", type: "string", fallback: "—", description: m.radio_group_prop_item_value() },
					{ name: "disabled", type: "boolean | null", fallback: "false", description: m.radio_group_prop_item_disabled() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
