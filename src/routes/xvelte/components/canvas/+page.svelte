<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleEdges from "./example-edges.svelte";
	import edgesSource from "./example-edges.svelte?raw";
	import ExampleControls from "./example-controls.svelte";
	import controlsSource from "./example-controls.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Canvas from "@xurxomf/xvelte/components/canvas";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const svgAttributes = {
		href: "https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/svg#attributes"
	};
</script>

<DocsArticle title="Canvas" description={m.canvas_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.canvas_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="edges">{m.canvas_edges()}</Typography.H3>
			<Typography.P>{m.canvas_edges_detail()}</Typography.P>
			<DocsExample source={edgesSource} filename="example-edges.svelte">
				<ExampleEdges />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="controls">{m.canvas_controls()}</Typography.H3>
			<Typography.P>{m.canvas_controls_detail()}</Typography.P>
			<DocsExample source={controlsSource} filename="example-controls.svelte">
				<ExampleControls />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.canvas_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "x / y", type: "number", fallback: "0", description: m.canvas_prop_offset() },
					{ name: "zoom", type: "number", fallback: "1", description: m.canvas_prop_zoom() },
					{ name: "minZoom / maxZoom", type: "number", fallback: "0.2 / 3", description: m.canvas_prop_zoom_bounds() },
					{ name: "zoomSpeed", type: "number", fallback: "0.0015", description: m.canvas_prop_zoom_speed() },
					{ name: "grid", type: "CanvasGrid", fallback: '"dots"', description: m.canvas_prop_grid() },
					{ name: "gridSize", type: "number", fallback: "24", description: m.canvas_prop_grid_size() },
					{ name: "snap", type: "number", fallback: "0", description: m.canvas_prop_snap() },
					{ name: "pannable", type: "boolean", fallback: "true", description: m.canvas_prop_pannable() },
					{ name: "zoomable", type: "boolean", fallback: "true", description: m.canvas_prop_zoomable() },
					{ name: "panOnMiddleClick", type: "boolean", fallback: "true", description: m.canvas_prop_middle() },
					{ name: "onpan", type: "(point: CanvasPoint) => void", fallback: "undefined", description: m.canvas_prop_onpan() },
					{ name: "onzoom", type: "(zoom: number) => void", fallback: "undefined", description: m.canvas_prop_onzoom() },
					{ name: "children", type: "Snippet", fallback: "—", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="node">Node</Typography.H3>
			<DocsPropsTable
				labelledBy="node"
				native={divAttributes}
				rows={[
					{ name: "id", type: "string", fallback: "—", description: m.canvas_prop_id() },
					{ name: "x / y", type: "number", fallback: "0", description: m.canvas_prop_position() },
					{ name: "selected", type: "boolean", fallback: "false", description: m.canvas_prop_selected() },
					{ name: "draggable", type: "boolean", fallback: "true", description: m.canvas_prop_draggable() },
					{ name: "selectable", type: "boolean", fallback: "true", description: m.canvas_prop_selectable() },
					{ name: "width / height", type: "number", fallback: "—", description: m.canvas_prop_dimensions() },
					{ name: "ondragstart", type: "(point: CanvasPoint) => void", fallback: "undefined", description: m.canvas_prop_drag_start() },
					{ name: "ondrag", type: "(point: CanvasPoint) => void", fallback: "undefined", description: m.canvas_prop_drag() },
					{ name: "ondragend", type: "(point: CanvasPoint) => void", fallback: "undefined", description: m.canvas_prop_drag_end() },
					{ name: "children", type: "Snippet", fallback: "—", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="edge">Edge</Typography.H3>
			<DocsPropsTable
				labelledBy="edge"
				rows={[
					{ name: "from / to", type: "CanvasPoint", fallback: "{ x: 0, y: 0 }", description: m.canvas_prop_points() },
					{ name: "fromNode / toNode", type: "string", fallback: "undefined", description: m.canvas_prop_nodes() },
					{ name: "type", type: "EdgePathType", fallback: '"bezier"', description: m.canvas_prop_path_type() },
					{ name: "strokeWidth", type: "number", fallback: "2", description: m.canvas_prop_stroke() },
					{ name: "animated", type: "boolean", fallback: "false", description: m.canvas_prop_animated() },
					{ name: "arrow", type: "boolean", fallback: "true", description: m.canvas_prop_arrow() },
					{ name: "selected", type: "boolean", fallback: "false", description: m.canvas_prop_edge_selected() },
					{ name: "label", type: "Snippet", fallback: "undefined", description: m.canvas_prop_edge_label() },
					{ name: "ref", type: "SVGSVGElement | null", fallback: "null", description: m.canvas_prop_edge_ref() },
				]}
			/>
			<Typography.P>
				<Typography.Link href={svgAttributes.href}>{m.canvas_svg_attributes()}</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="controls">Controls</Typography.H3>
			<DocsPropsTable
				labelledBy="controls"
				native={divAttributes}
				rows={[
					{ name: "position", type: "CanvasPosition", fallback: '"bottom-left"', description: m.canvas_prop_corner() },
					{ name: "step", type: "number", fallback: "1.25", description: m.canvas_prop_step() },
					{ name: "showZoom / showFit / showReset", type: "boolean", fallback: "true", description: m.canvas_prop_controls() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="minimap">Minimap</Typography.H3>
			<DocsPropsTable
				labelledBy="minimap"
				native={divAttributes}
				rows={[
					{ name: "position", type: "CanvasPosition", fallback: '"bottom-right"', description: m.canvas_prop_corner() },
					{ name: "width / height", type: "number", fallback: "160 / 110", description: m.canvas_prop_minimap_dimensions() },
					{ name: "padding", type: "number", fallback: "12", description: m.canvas_prop_minimap_padding() },
					{ name: "interactive", type: "boolean", fallback: "true", description: m.canvas_prop_minimap_interactive() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="canvascontext">CanvasContext</Typography.H3>
			<Typography.P>{m.canvas_context()}</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="getcanvascontext-edgepath-nodebounds-snapto">getCanvasContext / edgePath / nodeBounds / snapTo</Typography.H3>
			<Typography.P>{m.canvas_helpers()}</Typography.P>
		</section>
	</section>
</DocsArticle>
