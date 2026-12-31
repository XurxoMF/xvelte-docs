<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleControlled from "./example-controlled.svelte";
	import controlledSource from "./example-controlled.svelte?raw";
	import ExamplePortal from "./example-portal.svelte";
	import portalSource from "./example-portal.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Popover from "@xurxomf/xvelte/components/popover";',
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

<DocsArticle title="Popover" description={m.popover_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.popover_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="controlled">{m.popover_controlled()}</Typography.H3>
			<Typography.P>{m.popover_controlled_detail()}</Typography.P>
			<DocsExample source={controlledSource} filename="example-controlled.svelte">
				<ExampleControlled />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="portal">{m.popover_portal()}</Typography.H3>
			<Typography.P>{m.popover_portal_detail()}</Typography.P>
			<DocsExample source={portalSource} filename="example-portal.svelte" allowOverflow>
				<ExamplePortal />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.popover_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				rows={[
					{ name: "open", type: "boolean", fallback: "false", description: m.combobox_prop_open() },
					{ name: "onOpenChange", type: "(open: boolean) => void", fallback: "undefined", description: m.collapsible_prop_change() },
					{ name: "onOpenChangeComplete", type: "(open: boolean) => void", fallback: "undefined", description: m.docs_popover_open_complete() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="trigger">Trigger</Typography.H3>
			<DocsPropsTable
				labelledBy="trigger"
				native={buttonAttributes}
				rows={[
					{ name: "openOnHover", type: "boolean", fallback: "false", description: m.popover_prop_hover() },
					{ name: "openDelay", type: "number", fallback: "700", description: m.hover_card_prop_open_delay() },
					{ name: "closeDelay", type: "number", fallback: "300", description: m.hover_card_prop_close_delay() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'TriggerProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="content">Content</Typography.H3>
			<Typography.P>{m.popover_content_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="content"
				native={divAttributes}
				rows={[
					{ name: "portalProps", type: 'ContentProps["portalProps"]', fallback: "undefined", description: m.hover_card_prop_portal() },
					{ name: "side", type: 'ContentProps["side"]', fallback: '"bottom"', description: m.hover_card_prop_side() },
					{ name: "align", type: '"start" | "center" | "end"', fallback: '"center"', description: m.hover_card_prop_align() },
					{ name: "sideOffset", type: "number", fallback: "4", description: m.dropdown_menu_prop_offset() },
					{ name: "alignOffset", type: "number", fallback: "0", description: m.hover_card_prop_align_offset() },
					{ name: "customAnchor", type: 'ContentProps["customAnchor"]', fallback: "null", description: m.popover_prop_anchor() },
					{ name: "trapFocus", type: "boolean", fallback: "true", description: m.popover_prop_trap() },
					{ name: "preventScroll", type: "boolean", fallback: "false", description: m.dialog_prop_scroll() },
					{ name: "forceMount", type: "boolean", fallback: "false", description: m.alert_dialog_prop_force_mount() },
					{ name: "escapeKeydownBehavior", type: 'ContentProps["escapeKeydownBehavior"]', fallback: '"close"', description: m.dialog_prop_escape() },
					{ name: "interactOutsideBehavior", type: 'ContentProps["interactOutsideBehavior"]', fallback: '"close"', description: m.dialog_prop_outside() },
					{ name: "children", type: 'ContentProps["children"]', fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'ContentProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
			<Typography.P>
				{m.popover_bits_options()}
				<Typography.Link href="https://bits-ui.com/docs/components/popover#api-reference">Bits UI Popover</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="header">Header / Title / Description</Typography.H3>
			<Typography.P>{m.popover_header_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="header"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="close">Close</Typography.H3>
			<DocsPropsTable
				labelledBy="close"
				native={buttonAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'CloseProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="portal-api">Portal</Typography.H3>
			<DocsPropsTable
				labelledBy="portal-api"
				rows={[
					{ name: "to", type: "Element | string", fallback: "document.body", description: m.context_menu_prop_target() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.context_menu_prop_portal_disabled() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
