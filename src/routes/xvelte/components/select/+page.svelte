<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleGrouped from "./example-grouped.svelte";
	import groupedSource from "./example-grouped.svelte?raw";
	import ExampleMultiple from "./example-multiple.svelte";
	import multipleSource from "./example-multiple.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Select from "@xurxomf/xvelte/components/select";',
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

<DocsArticle title="Select" description={m.select_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.select_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="grouped">{m.select_grouped()}</Typography.H3>
			<Typography.P>{m.select_grouped_detail()}</Typography.P>
			<DocsExample source={groupedSource} filename="example-grouped.svelte">
				<ExampleGrouped />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="multiple">{m.select_multiple()}</Typography.H3>
			<Typography.P>{m.select_multiple_detail()}</Typography.P>
			<DocsExample source={multipleSource} filename="example-multiple.svelte">
				<ExampleMultiple />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.select_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				rows={[
					{ name: "type", type: '"single" | "multiple"', fallback: "—", description: m.select_prop_type() },
					{ name: "value", type: "string | string[]", fallback: '"" / []', description: m.select_prop_value() },
					{ name: "onValueChange", type: 'RootProps["onValueChange"]', fallback: "undefined", description: m.select_prop_change() },
					{ name: "open", type: "boolean", fallback: "false", description: m.docs_open_state() },
					{ name: "onOpenChange", type: "(open: boolean) => void", fallback: "undefined", description: m.docs_on_open_change() },
					{ name: "onOpenChangeComplete", type: "(open: boolean) => void", fallback: "undefined", description: m.docs_on_open_complete() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.select_prop_disabled() },
					{ name: "required", type: "boolean", fallback: "false", description: m.select_prop_required() },
					{ name: "name", type: "string", fallback: '""', description: m.select_prop_name() },
					{ name: "autocomplete", type: 'HTMLInputAttributes["autocomplete"]', fallback: "undefined", description: m.select_prop_autocomplete() },
					{ name: "loop", type: "boolean", fallback: "false", description: m.select_prop_loop() },
					{ name: "scrollAlignment", type: '"nearest" | "center"', fallback: '"nearest"', description: m.select_prop_scroll_alignment() },
					{ name: "items", type: "{ value: string; label: string; disabled?: boolean }[]", fallback: "[]", description: m.select_prop_items() },
					{ name: "allowDeselect", type: "boolean", fallback: "false", description: m.select_prop_deselect() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="trigger">Trigger</Typography.H3>
			<Typography.P>{m.select_trigger_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="trigger"
				native={buttonAttributes}
				rows={[
					{ name: "size", type: '"sm" | "default"', fallback: '"default"', description: m.select_prop_size() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="content">Content</Typography.H3>
			<Typography.P>{m.select_content_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="content"
				native={divAttributes}
				rows={[
					{ name: "portalProps", type: 'Omit<PortalProps, "children">', fallback: "undefined", description: m.docs_portal_props() },
					{ name: "side", type: 'ContentProps["side"]', fallback: '"bottom"', description: m.select_prop_side() },
					{ name: "align", type: '"start" | "center" | "end"', fallback: '"center"', description: m.select_prop_align() },
					{ name: "sideOffset", type: "number", fallback: "4", description: m.select_prop_offset() },
					{ name: "preventScroll", type: "boolean", fallback: "true", description: m.dialog_prop_scroll() },
					{ name: "forceMount", type: "boolean", fallback: "false", description: m.sheet_prop_force_mount() },
					{ name: "onEscapeKeydown", type: "(event: KeyboardEvent) => void", fallback: "undefined", description: m.select_prop_escape() },
					{ name: "onInteractOutside", type: 'ContentProps["onInteractOutside"]', fallback: "undefined", description: m.select_prop_outside() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="item">Item</Typography.H3>
			<Typography.P>{m.select_item_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="item"
				native={divAttributes}
				rows={[
					{ name: "value", type: "string", fallback: "—", description: m.select_prop_item_value() },
					{ name: "label", type: "string", fallback: "—", description: m.select_prop_label() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.select_prop_item_disabled() },
					{ name: "onHighlight", type: "() => void", fallback: "undefined", description: m.select_prop_highlight() },
					{ name: "onUnhighlight", type: "() => void", fallback: "undefined", description: m.select_prop_unhighlight() },
					{ name: "children", type: "Snippet<[{ selected: boolean; highlighted: boolean }]>", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="groups">Group / GroupHeading / Label</Typography.H3>
			<Typography.P>{m.select_groups_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="groups"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="separator">Separator</Typography.H3>
			<Typography.P>{m.select_separator_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="separator"
				native={divAttributes}
				rows={[
					{ name: "orientation", type: '"horizontal" | "vertical"', fallback: '"horizontal"', description: m.separator_prop_orientation() },
					{ name: "decorative", type: "boolean", fallback: "false", description: m.separator_prop_decorative() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="portal">Portal</Typography.H3>
			<Typography.P>{m.select_portal_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="portal"
				rows={[
					{ name: "to", type: "string | Element", fallback: "document.body", description: m.docs_portal_target() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.docs_portal_disabled() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="scroll-buttons">ScrollUpButton / ScrollDownButton</Typography.H3>
			<Typography.P>{m.select_scroll_buttons_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="scroll-buttons"
				native={divAttributes}
				rows={[
					{ name: "delay", type: "(tick: number) => number", fallback: "() => 50", description: m.select_prop_delay() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
