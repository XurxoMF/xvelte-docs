<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleConstraints from "./example-constraints.svelte";
	import constraintsSource from "./example-constraints.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as WidgetGrid from "@xurxomf/xvelte/components/widget-grid";',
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

<DocsArticle title="Widget Grid" description={m.widget_grid_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.widget_grid_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="constraints">{m.widget_grid_constraints()}</Typography.H3>
			<Typography.P>{m.widget_grid_constraints_detail()}</Typography.P>
			<DocsExample source={constraintsSource} filename="example-constraints.svelte">
				<ExampleConstraints />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.widget_grid_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "columns", type: "number | Partial<Record<WidgetGridBreakpoint, number>>", fallback: "12", description: m.widget_grid_prop_columns() },
					{ name: "gap", type: "number", fallback: "16", description: m.widget_grid_prop_gap() },
					{ name: "mode", type: "WidgetGridMode", fallback: '"top"', description: m.widget_grid_prop_mode() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.widget_grid_prop_disabled() },
					{ name: "draggable", type: "boolean", fallback: "true", description: m.widget_grid_prop_draggable() },
					{ name: "resizable", type: "boolean", fallback: "true", description: m.widget_grid_prop_resizable() },
					{ name: "onMoveStart", type: "(item: WidgetGridItemState, items: WidgetGridItemState[]) => void", fallback: "undefined", description: m.widget_grid_prop_move_start() },
					{ name: "onMoving", type: "(item: WidgetGridItemState, items: WidgetGridItemState[]) => void", fallback: "undefined", description: m.widget_grid_prop_moving() },
					{ name: "onMoveEnd", type: "(item: WidgetGridItemState, items: WidgetGridItemState[]) => void", fallback: "undefined", description: m.widget_grid_prop_move_end() },
					{ name: "onResizeStart", type: "(item: WidgetGridItemState, items: WidgetGridItemState[]) => void", fallback: "undefined", description: m.widget_grid_prop_resize_start() },
					{ name: "onResizing", type: "(item: WidgetGridItemState, items: WidgetGridItemState[]) => void", fallback: "undefined", description: m.widget_grid_prop_resizing() },
					{ name: "onResizeEnd", type: "(item: WidgetGridItemState, items: WidgetGridItemState[]) => void", fallback: "undefined", description: m.widget_grid_prop_resize_end() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="item">Item</Typography.H3>
			<Typography.P>{m.widget_grid_item_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="item"
				native={divAttributes}
				rows={[
					{ name: "id", type: "string | number", fallback: "—", description: m.widget_grid_prop_id() },
					{ name: "x / y", type: "number", fallback: "—", description: m.widget_grid_prop_position() },
					{ name: "width / height", type: "number", fallback: "1", description: m.widget_grid_prop_dimensions() },
					{ name: "minWidth / maxWidth / minHeight / maxHeight", type: "number", fallback: "undefined", description: m.widget_grid_prop_limits() },
					{ name: "static", type: "boolean", fallback: "false", description: m.widget_grid_prop_static() },
					{ name: "draggable", type: "boolean", fallback: "—", description: m.widget_grid_prop_item_drag() },
					{ name: "resizable", type: "boolean", fallback: "—", description: m.widget_grid_prop_item_resize() },
					{ name: "onMoveStart", type: "(item: WidgetGridItemState) => void", fallback: "undefined", description: m.widget_grid_prop_move_start() },
					{ name: "onMoving", type: "(item: WidgetGridItemState) => void", fallback: "undefined", description: m.widget_grid_prop_moving() },
					{ name: "onMoveEnd", type: "(item: WidgetGridItemState) => void", fallback: "undefined", description: m.widget_grid_prop_move_end() },
					{ name: "onResizeStart", type: "(item: WidgetGridItemState) => void", fallback: "undefined", description: m.widget_grid_prop_resize_start() },
					{ name: "onResizing", type: "(item: WidgetGridItemState) => void", fallback: "undefined", description: m.widget_grid_prop_resizing() },
					{ name: "onResizeEnd", type: "(item: WidgetGridItemState) => void", fallback: "undefined", description: m.widget_grid_prop_resize_end() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="handles">DragHandle / ResizeHandle</Typography.H3>
			<Typography.P>{m.widget_grid_handles_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="handles"
				native={buttonAttributes}
				rows={[
					{ name: "aria-label", type: "string", fallback: "—", description: m.widget_grid_prop_label() },
					{ name: "children", type: "Snippet", fallback: "—", description: m.widget_grid_prop_handle_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="types">WidgetGridMode / WidgetGridBreakpoint / WidgetGridItemState</Typography.H3>
			<Typography.P>{m.widget_grid_types_note()}</Typography.P>
		</section>
	</section>
</DocsArticle>
