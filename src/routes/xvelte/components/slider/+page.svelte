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
	import ExampleBuffer from "./example-buffer.svelte";
	import bufferSource from "./example-buffer.svelte?raw";
	import ExampleVertical from "./example-vertical.svelte";
	import verticalSource from "./example-vertical.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Slider from "@xurxomf/xvelte/components/slider";',
		'<\/script>'
	].join("\n");

	const spanAttributes = {
		element: "<span>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span#attributes"
	};
</script>

<DocsArticle title="Slider" description={m.slider_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.slider_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="range">{m.slider_range()}</Typography.H3>
			<Typography.P>{m.slider_range_detail()}</Typography.P>
			<DocsExample source={rangeSource} filename="example-range.svelte">
				<ExampleRange />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="buffer">{m.slider_buffer()}</Typography.H3>
			<Typography.P>{m.slider_buffer_detail()}</Typography.P>
			<DocsExample source={bufferSource} filename="example-buffer.svelte">
				<ExampleBuffer />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="vertical">{m.slider_vertical()}</Typography.H3>
			<Typography.P>{m.slider_vertical_detail()}</Typography.P>
			<DocsExample source={verticalSource} filename="example-vertical.svelte">
				<ExampleVertical />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.slider_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={spanAttributes}
				rows={[
					{ name: "type", type: '"single" | "multiple"', fallback: "—", description: m.slider_prop_type() },
					{ name: "value", type: "number | number[]", fallback: "—", description: m.slider_prop_value() },
					{ name: "bufferValue", type: "number", fallback: "undefined", description: m.slider_prop_buffer() },
					{ name: "thumbLabel", type: "string | ((index: number) => string)", fallback: "undefined", description: m.slider_prop_label() },
					{ name: "min", type: "number", fallback: "0", description: m.slider_prop_min() },
					{ name: "max", type: "number", fallback: "100", description: m.slider_prop_max() },
					{ name: "step", type: "number | number[]", fallback: "1", description: m.slider_prop_step() },
					{ name: "orientation", type: '"horizontal" | "vertical"', fallback: '"horizontal"', description: m.slider_prop_orientation() },
					{ name: "dir", type: '"ltr" | "rtl"', fallback: "—", description: m.slider_prop_dir() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.slider_prop_disabled() },
					{ name: "autoSort", type: "boolean", fallback: "true", description: m.slider_prop_sort() },
					{ name: "thumbPositioning", type: '"contain" | "overflow"', fallback: '"contain"', description: m.slider_prop_position() },
					{ name: "trackPadding", type: "number", fallback: "undefined", description: m.slider_prop_padding() },
					{ name: "onValueChange", type: 'RootProps["onValueChange"]', fallback: "undefined", description: m.slider_prop_change() },
					{ name: "onValueCommit", type: 'RootProps["onValueCommit"]', fallback: "undefined", description: m.slider_prop_commit() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_span() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
