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
	import ExampleReset from "./example-reset.svelte";
	import resetSource from "./example-reset.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Resizable from "@xurxomf/xvelte/components/resizable";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};
</script>

<DocsArticle title="Resizable" description={m.resizable_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.resizable_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="vertical">{m.resizable_vertical()}</Typography.H3>
			<Typography.P>{m.resizable_vertical_detail()}</Typography.P>
			<DocsExample source={verticalSource} filename="example-vertical.svelte">
				<ExampleVertical />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="reset">{m.resizable_reset()}</Typography.H3>
			<Typography.P>{m.resizable_reset_detail()}</Typography.P>
			<DocsExample source={resetSource} filename="example-reset.svelte">
				<ExampleReset />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="pane-group">PaneGroup</Typography.H3>
			<Typography.P>{m.resizable_group_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="pane-group"
				native={divAttributes}
				rows={[
					{ name: "direction", type: "\"horizontal\" | \"vertical\"", fallback: "—", description: m.resizable_prop_direction() },
					{ name: "autoSaveId", type: "string | null", fallback: "null", description: m.resizable_prop_autosave() },
					{ name: "keyboardResizeBy", type: "number | null", fallback: "null", description: m.resizable_prop_keyboard() },
					{ name: "onLayoutChange", type: "(layout: number[]) => void | null", fallback: "undefined", description: m.resizable_prop_layout_change() },
					{ name: "storage", type: "PaneGroupProps[\"storage\"]", fallback: "localStorage", description: m.resizable_prop_storage() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="pane">Pane</Typography.H3>
			<Typography.P>{m.resizable_pane_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="pane"
				native={divAttributes}
				rows={[
					{ name: "defaultSize", type: "number", fallback: "—", description: m.resizable_prop_default_size() },
					{ name: "minSize", type: "number", fallback: "0", description: m.resizable_prop_min_size() },
					{ name: "maxSize", type: "number", fallback: "100", description: m.resizable_prop_max_size() },
					{ name: "collapsible", type: "boolean", fallback: "false", description: m.resizable_prop_collapsible() },
					{ name: "collapsedSize", type: "number", fallback: "0", description: m.resizable_prop_collapsed_size() },
					{ name: "order", type: "number", fallback: "—", description: m.resizable_prop_order() },
					{ name: "onCollapse", type: "() => void", fallback: "undefined", description: m.resizable_prop_collapse() },
					{ name: "onExpand", type: "() => void", fallback: "undefined", description: m.resizable_prop_expand() },
					{ name: "onResize", type: "(size: number, previousSize: number | undefined) => void", fallback: "undefined", description: m.resizable_prop_resize() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="handle">Handle</Typography.H3>
			<Typography.P>{m.resizable_handle_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="handle"
				native={divAttributes}
				rows={[
					{ name: "withHandle", type: "boolean", fallback: "false", description: m.resizable_prop_grip() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.resizable_prop_handle_disabled() },
					{ name: "onDraggingChange", type: "(isDragging: boolean) => void", fallback: "undefined", description: m.resizable_prop_dragging() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="group-methods">getId / getLayout / setLayout</Typography.H3>
			<Typography.P>{m.resizable_methods_note()}</Typography.P>
		</section>
	</section>
</DocsArticle>
