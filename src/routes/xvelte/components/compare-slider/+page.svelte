<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleVertical from "./example-vertical.svelte";
	import verticalSource from "./example-vertical.svelte?raw";
	import ExampleValue from "./example-value.svelte";
	import valueSource from "./example-value.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as CompareSlider from "@xurxomf/xvelte/components/compare-slider";',
		'<\/script>'
	].join("\n");
</script>

<DocsArticle title="Compare Slider" description={m.compare_slider_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.compare_slider_setup()}</Typography.P>
		<Typography.P>
			{m.docs_sample_pattern()}
			<Typography.Link href="/samples/pattern.webp" download="pattern.webp">pattern.webp</Typography.Link>
		</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="vertical">{m.compare_slider_vertical()}</Typography.H3>
			<Typography.P>{m.compare_slider_vertical_detail()}</Typography.P>
			<DocsExample source={verticalSource} filename="example-vertical.svelte">
				<ExampleVertical />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="value">{m.compare_slider_value()}</Typography.H3>
			<Typography.P>{m.compare_slider_value_detail()}</Typography.P>
			<DocsExample source={valueSource} filename="example-value.svelte">
				<ExampleValue />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.compare_slider_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.compare_slider_keyboard()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				rows={[
					{ name: "value", type: "number", fallback: "50", description: m.compare_slider_prop_value() },
					{ name: "orientation", type: "Orientation", fallback: '"horizontal"', description: m.compare_slider_prop_orientation() },
					{ name: "class", type: "string", fallback: "undefined", description: m.compare_slider_prop_root_class() },
					{ name: "children", type: "Snippet", fallback: "—", description: m.docs_required_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="item">Item</Typography.H3>
			<DocsPropsTable
				labelledBy="item"
				rows={[
					{ name: "target", type: '"first" | "second"', fallback: '"first"', description: m.compare_slider_prop_target() },
					{ name: "class", type: "string", fallback: "undefined", description: m.compare_slider_prop_item_class() },
					{ name: "children", type: "Snippet", fallback: "—", description: m.docs_required_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="handle">Handle</Typography.H3>
			<DocsPropsTable
				labelledBy="handle"
				rows={[
					{ name: "children", type: "Snippet", fallback: "—", description: m.compare_slider_prop_icon() },
					{ name: "class", type: "string", fallback: "undefined", description: m.compare_slider_prop_handle_class() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
