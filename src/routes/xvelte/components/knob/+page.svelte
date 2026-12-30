<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleRange from "./example-range.svelte";
	import rangeSource from "./example-range.svelte?raw";
	import ExampleReset from "./example-reset.svelte";
	import resetSource from "./example-reset.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Knob from "@xurxomf/xvelte/components/knob";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};
</script>

<DocsArticle title="Knob" description={m.knob_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.knob_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="range">{m.knob_range()}</Typography.H3>
			<Typography.P>{m.knob_range_detail()}</Typography.P>
			<DocsExample source={rangeSource} filename="example-range.svelte">
				<ExampleRange />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="reset">{m.knob_reset()}</Typography.H3>
			<Typography.P>{m.knob_reset_detail()}</Typography.P>
			<DocsExample source={resetSource} filename="example-reset.svelte">
				<ExampleReset />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.knob_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.knob_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "value", type: "number", fallback: "0", description: m.knob_prop_value() },
					{ name: "defaultValue", type: "number", fallback: "undefined", description: m.knob_prop_default() },
					{ name: "min", type: "number", fallback: "0", description: m.knob_prop_min() },
					{ name: "max", type: "number", fallback: "100", description: m.knob_prop_max() },
					{ name: "step", type: "number", fallback: "1", description: m.knob_prop_step() },
					{ name: "label", type: "string", fallback: "—", description: m.knob_prop_label() },
					{ name: "size", type: "number", fallback: "60", description: m.knob_prop_size() },
					{ name: "color", type: "string", fallback: '"var(--primary)"', description: m.knob_prop_color() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.knob_prop_disabled() },
					{ name: "onValueChange", type: "(value: number) => void", fallback: "undefined", description: m.knob_prop_change() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
			<Typography.P>{m.knob_value_note()}</Typography.P>
		</section>
	</section>
</DocsArticle>
