<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExamplePlacement from "./example-placement.svelte";
	import placementSource from "./example-placement.svelte?raw";
	import ExamplePortal from "./example-portal.svelte";
	import portalSource from "./example-portal.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as HoverCard from "@xurxomf/xvelte/components/hover-card";',
		'<\/script>'
	].join("\n");

	const aAttributes = {
		element: "<a>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/a#attributes"
	};

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};
</script>

<DocsArticle title="Hover Card" description={m.hover_card_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.hover_card_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="placement">{m.hover_card_placement()}</Typography.H3>
			<Typography.P>{m.hover_card_placement_detail()}</Typography.P>
			<DocsExample source={placementSource} filename="example-placement.svelte">
				<ExamplePlacement />
			</DocsExample>
		</section>
		<section class="space-y-3">
			<Typography.H3 id="portal">{m.hover_card_portal()}</Typography.H3>
			<Typography.P>{m.hover_card_portal_detail()}</Typography.P>
			<DocsExample source={portalSource} filename="example-portal.svelte">
				<ExamplePortal />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.hover_card_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				rows={[
					{ name: "open", type: "boolean", fallback: "false", description: m.hover_card_prop_open() },
					{ name: "onOpenChange", type: "(open: boolean) => void", fallback: "undefined", description: m.hover_card_prop_change() },
					{ name: "onOpenChangeComplete", type: "(open: boolean) => void", fallback: "undefined", description: m.docs_popover_open_complete() },
					{ name: "openDelay", type: "number", fallback: "700", description: m.hover_card_prop_open_delay() },
					{ name: "closeDelay", type: "number", fallback: "300", description: m.hover_card_prop_close_delay() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.hover_card_prop_disabled() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="trigger">Trigger</Typography.H3>
			<DocsPropsTable
				labelledBy="trigger"
				native={aAttributes}
				rows={[
					{ name: "child", type: 'TriggerProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.footnote_ref_anchor() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="content">Content</Typography.H3>
			<Typography.P>{m.hover_card_content_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="content"
				native={divAttributes}
				rows={[
					{ name: "side", type: '"top" | "right" | "bottom" | "left"', fallback: '"top"', description: m.hover_card_prop_side() },
					{ name: "align", type: '"start" | "center" | "end"', fallback: '"center"', description: m.hover_card_prop_align() },
					{ name: "sideOffset", type: "number", fallback: "4", description: m.dropdown_menu_prop_offset() },
					{ name: "alignOffset", type: "number", fallback: "0", description: m.hover_card_prop_align_offset() },
					{ name: "avoidCollisions", type: "boolean", fallback: "true", description: m.hover_card_prop_collision() },
					{ name: "forceMount", type: "boolean", fallback: "false", description: m.alert_dialog_prop_force_mount() },
					{ name: "portalProps", type: 'Omit<PortalProps, "children">', fallback: "undefined", description: m.hover_card_prop_portal() },
					{ name: "children", type: 'ContentProps["children"]', fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: 'ContentProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
			<Typography.P>
				{m.hover_card_bits_options()}
				<Typography.Link href="https://bits-ui.com/docs/components/link-preview#api-reference">Bits UI Link Preview</Typography.Link>
			</Typography.P>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="portal-api">Portal</Typography.H3>
			<DocsPropsTable
				labelledBy="portal-api"
				rows={[
					{ name: "to", type: "Element | string", fallback: "document.body", description: m.alert_dialog_prop_target() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.alert_dialog_prop_disabled() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
