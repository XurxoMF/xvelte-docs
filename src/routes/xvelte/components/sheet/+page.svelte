<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleBottom from "./example-bottom.svelte";
	import bottomSource from "./example-bottom.svelte?raw";
	import ExamplePortal from "./example-portal.svelte";
	import portalSource from "./example-portal.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Sheet from "@xurxomf/xvelte/components/sheet";',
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

<DocsArticle title="Sheet" description={m.sheet_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.sheet_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="bottom">{m.sheet_bottom()}</Typography.H3>
			<Typography.P>{m.sheet_bottom_detail()}</Typography.P>
			<DocsExample source={bottomSource} filename="example-bottom.svelte">
				<ExampleBottom />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="portal">{m.sheet_portal()}</Typography.H3>
			<Typography.P>{m.sheet_portal_detail()}</Typography.P>
			<DocsExample source={portalSource} filename="example-portal.svelte">
				<ExamplePortal />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.sheet_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				rows={[
					{ name: "open", type: "boolean", fallback: "false", description: m.docs_open_state() },
					{ name: "onOpenChange", type: "(open: boolean) => void", fallback: "undefined", description: m.docs_on_open_change() },
					{ name: "onOpenChangeComplete", type: "(open: boolean) => void", fallback: "undefined", description: m.docs_on_open_complete() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="controls">Trigger / Close</Typography.H3>
			<Typography.P>{m.sheet_controls_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="controls"
				native={buttonAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="content">Content</Typography.H3>
			<Typography.P>{m.sheet_content_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="content"
				native={divAttributes}
				rows={[
					{ name: "side", type: "ContentSides", fallback: '"right"', description: m.sheet_prop_side() },
					{ name: "showCloseButton", type: "boolean", fallback: "true", description: m.dialog_prop_content_close() },
					{ name: "portalProps", type: 'Omit<PortalProps, "children">', fallback: "undefined", description: m.docs_portal_props() },
					{ name: "trapFocus", type: "boolean", fallback: "true", description: m.sheet_prop_trap() },
					{ name: "preventScroll", type: "boolean", fallback: "true", description: m.dialog_prop_scroll() },
					{ name: "restoreScrollDelay", type: "number | null", fallback: "null", description: m.sheet_prop_restore() },
					{ name: "preventBodyPointerEvents", type: "boolean", fallback: "true", description: m.sheet_prop_pointer_events() },
					{ name: "preventOverflowTextSelection", type: "boolean", fallback: "true", description: m.sheet_prop_text_selection() },
					{ name: "onOpenAutoFocus", type: "(event: Event) => void", fallback: "undefined", description: m.sheet_prop_focus_open() },
					{ name: "onCloseAutoFocus", type: "(event: Event) => void", fallback: "undefined", description: m.sheet_prop_focus_close() },
					{ name: "onEscapeKeydown", type: "(event: KeyboardEvent) => void", fallback: "undefined", description: m.select_prop_escape() },
					{ name: "escapeKeydownBehavior", type: '"close" | "defer-otherwise-close" | "defer-otherwise-ignore" | "ignore"', fallback: '"close"', description: m.dialog_prop_escape() },
					{ name: "onInteractOutside", type: 'ContentProps["onInteractOutside"]', fallback: "undefined", description: m.select_prop_outside() },
					{ name: "interactOutsideBehavior", type: '"close" | "defer-otherwise-close" | "defer-otherwise-ignore" | "ignore"', fallback: '"close"', description: m.dialog_prop_outside() },
					{ name: "forceMount", type: "boolean", fallback: "false", description: m.sheet_prop_force_mount() },
					{ name: "children", type: "Snippet", fallback: "—", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="layout">Header / Footer</Typography.H3>
			<Typography.P>{m.sheet_layout_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="layout"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="title">Title</Typography.H3>
			<Typography.P>{m.sheet_title_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="title"
				native={divAttributes}
				rows={[
					{ name: "level", type: "1 | 2 | 3 | 4 | 5 | 6", fallback: "2", description: m.sheet_prop_level() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="description">Description</Typography.H3>
			<Typography.P>{m.sheet_description_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="description"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="portal-api">Portal</Typography.H3>
			<Typography.P>{m.sheet_portal_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="portal-api"
				rows={[
					{ name: "to", type: "string | Element", fallback: "document.body", description: m.docs_portal_target() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.docs_portal_disabled() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="overlay">Overlay</Typography.H3>
			<Typography.P>{m.sheet_overlay_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="overlay"
				native={divAttributes}
				rows={[
					{ name: "forceMount", type: "boolean", fallback: "false", description: m.sheet_prop_force_mount() },
					{ name: "children", type: "Snippet<[{ open: boolean }]>", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ open: boolean; props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
