<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleGrid from "./example-grid.svelte";
	import gridSource from "./example-grid.svelte?raw";
	import ExampleImage from "./example-image.svelte";
	import imageSource from "./example-image.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as PointPicker from "@xurxomf/xvelte/components/point-picker";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const typeSource = [
		"type Point = { x: number; y: number };",
		'type PointOrigin = "top-left" | "top-right" | "bottom-left" | "bottom-right";'
	].join("\n");
</script>

<DocsArticle title="Point Picker" description={m.point_picker_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.point_picker_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="grid">{m.point_picker_grid()}</Typography.H3>
			<Typography.P>{m.point_picker_grid_detail()}</Typography.P>
			<DocsExample source={gridSource} filename="example-grid.svelte">
				<ExampleGrid />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="image">{m.point_picker_image()}</Typography.H3>
			<Typography.P>{m.point_picker_image_detail()}</Typography.P>
			<Typography.P>
				{m.docs_sample_pattern()}
				<Typography.Link href="/samples/pattern.webp" download="pattern.webp">pattern.webp</Typography.Link>
			</Typography.P>
			<DocsExample source={imageSource} filename="example-image.svelte">
				<ExampleImage />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.point_picker_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.point_picker_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "value", type: "Point", fallback: "undefined", description: m.point_picker_prop_value() },
					{ name: "defaultValue", type: "Point", fallback: "—", description: m.point_picker_prop_default() },
					{ name: "minX / minY", type: "number", fallback: "0", description: m.point_picker_prop_min() },
					{ name: "maxX / maxY", type: "number", fallback: "100", description: m.point_picker_prop_max() },
					{ name: "stepX / stepY", type: "number", fallback: "1", description: m.point_picker_prop_step() },
					{ name: "origin", type: "PointOrigin", fallback: '"top-left"', description: m.point_picker_prop_origin() },
					{ name: "label", type: "string", fallback: "—", description: m.point_picker_prop_label() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.point_picker_prop_disabled() },
					{ name: "showGrid", type: "boolean", fallback: "false", description: m.point_picker_prop_grid() },
					{ name: "gridX / gridY", type: "number", fallback: "10", description: m.point_picker_prop_grid_step() },
					{ name: "showCrosshair", type: "boolean", fallback: "false", description: m.point_picker_prop_crosshair() },
					{ name: "showCursor", type: "boolean", fallback: "true", description: m.point_picker_prop_show_cursor() },
					{ name: "showValue", type: "boolean", fallback: "false", description: m.point_picker_prop_show_value() },
					{ name: "formatValue", type: "(value: Point) => string", fallback: "—", description: m.point_picker_prop_format() },
					{ name: "onValueChange", type: "(value: Point) => void", fallback: "undefined", description: m.point_picker_prop_change() },
					{ name: "onValueCommit", type: "(value: Point) => void", fallback: "undefined", description: m.point_picker_prop_commit() },
					{ name: "cursor", type: "Snippet<[Point]>", fallback: "—", description: m.point_picker_prop_cursor() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.point_picker_prop_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="point-types">Point / PointOrigin</Typography.H3>
			<Typography.P>{m.point_picker_types_note()}</Typography.P>
			<DocsCodeBlock source={typeSource} language="typescript" />
		</section>
	</section>
</DocsArticle>
