<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleShortcut from "./example-shortcut.svelte";
	import shortcutSource from "./example-shortcut.svelte?raw";
	import ExamplePortal from "./example-portal.svelte";
	import portalSource from "./example-portal.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Tooltip from "@xurxomf/xvelte/components/tooltip";',
		'<\/script>'
	].join("\n");

	const buttonAttributes = {
		element: "<button>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#attributes"
	};

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};
</script>

<DocsArticle title="Tooltip" description={m.tooltip_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.tooltip_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="shortcut">{m.tooltip_shortcut()}</Typography.H3>
			<Typography.P>{m.tooltip_shortcut_detail()}</Typography.P>
			<DocsExample source={shortcutSource} filename="example-shortcut.svelte">
				<ExampleShortcut />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="portal">{m.tooltip_portal()}</Typography.H3>
			<Typography.P>{m.tooltip_portal_detail()}</Typography.P>
			<DocsExample source={portalSource} filename="example-portal.svelte" allowOverflow>
				<ExamplePortal />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="provider">Provider</Typography.H3>
			<Typography.P>{m.tooltip_provider_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="provider"
				rows={[
					{ name: "delayDuration", type: "number", fallback: "0", description: m.tooltip_prop_delay() },
					{ name: "skipDelayDuration", type: "number", fallback: "300", description: m.tooltip_prop_skip() },
					{ name: "disableHoverableContent", type: "boolean", fallback: "false", description: m.tooltip_prop_hoverable() },
					{ name: "disableCloseOnTriggerClick", type: "boolean", fallback: "false", description: m.tooltip_prop_click() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.tooltip_prop_disabled() },
					{ name: "ignoreNonKeyboardFocus", type: "boolean", fallback: "false", description: m.tooltip_prop_ignore_focus() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.tooltip_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				rows={[
					{ name: "open", type: "boolean", fallback: "false", description: m.docs_open_state() },
					{ name: "onOpenChange", type: "(open: boolean) => void", fallback: "undefined", description: m.docs_on_open_change() },
					{ name: "onOpenChangeComplete", type: "(open: boolean) => void", fallback: "undefined", description: m.docs_on_open_complete() },
					{ name: "delayDuration", type: "number", fallback: "—", description: m.tooltip_prop_delay() },
					{ name: "disableHoverableContent", type: "boolean", fallback: "—", description: m.tooltip_prop_hoverable() },
					{ name: "disableCloseOnTriggerClick", type: "boolean", fallback: "—", description: m.tooltip_prop_click() },
					{ name: "disabled", type: "boolean", fallback: "—", description: m.tooltip_prop_disabled() },
					{ name: "ignoreNonKeyboardFocus", type: "boolean", fallback: "—", description: m.tooltip_prop_ignore_focus() },
					{ name: "triggerId", type: "string | null", fallback: "null", description: m.tooltip_prop_trigger_id() },
					{ name: "tether", type: 'RootProps<T>["tether"]', fallback: "undefined", description: m.tooltip_prop_tether() },
					{ name: "children", type: 'RootProps<T>["children"]', fallback: "undefined", description: m.tooltip_prop_root_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="trigger">Trigger</Typography.H3>
			<Typography.P>{m.tooltip_trigger_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="trigger"
				native={buttonAttributes}
				rows={[
					{ name: "payload", type: 'TriggerProps<T>["payload"]', fallback: "undefined", description: m.tooltip_prop_payload() },
					{ name: "tether", type: 'TriggerProps<T>["tether"]', fallback: "undefined", description: m.tooltip_prop_tether() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="content">Content</Typography.H3>
			<Typography.P>{m.tooltip_content_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="content"
				native={divAttributes}
				rows={[
					{ name: "side", type: 'ContentProps["side"]', fallback: '"top"', description: m.tooltip_prop_side() },
					{ name: "align", type: '"start" | "center" | "end"', fallback: '"center"', description: m.tooltip_prop_align() },
					{ name: "sideOffset", type: "number", fallback: "0", description: m.tooltip_prop_offset() },
					{ name: "avoidCollisions", type: "boolean", fallback: "true", description: m.tooltip_prop_collision() },
					{ name: "collisionPadding", type: 'ContentProps["collisionPadding"]', fallback: "0", description: m.tooltip_prop_padding() },
					{ name: "forceMount", type: "boolean", fallback: "false", description: m.tooltip_prop_force() },
					{ name: "arrowClasses", type: "string", fallback: "undefined", description: m.tooltip_prop_arrow() },
					{ name: "portalProps", type: 'Omit<PortalProps, "children">', fallback: "undefined", description: m.docs_portal_props() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'ContentProps["child"]', fallback: "undefined", description: m.tooltip_prop_content_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="portal-api">Portal</Typography.H3>
			<Typography.P>{m.tooltip_portal_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="portal-api"
				rows={[
					{ name: "to", type: "string | Element", fallback: "document.body", description: m.docs_portal_target() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.docs_portal_disabled() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
