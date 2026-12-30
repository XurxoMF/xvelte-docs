<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleRight from "./example-right.svelte";
	import rightSource from "./example-right.svelte?raw";
	import ExampleNested from "./example-nested.svelte";
	import nestedSource from "./example-nested.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Drawer from "@xurxomf/xvelte/components/drawer";',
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

	const headingAttributes = {
		element: "<h1>–<h6>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/Heading_Elements#attributes"
	};

	const backdropSource = [
		'<Drawer.Portal>',
		'\t<Drawer.Overlay />',
		'</Drawer.Portal>'
	].join("\n");
</script>

<DocsArticle title="Drawer" description={m.drawer_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.drawer_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="right">{m.drawer_right()}</Typography.H3>
			<Typography.P>{m.drawer_right_detail()}</Typography.P>
			<DocsExample source={rightSource} filename="example-right.svelte">
				<ExampleRight />
			</DocsExample>
		</section>
		<section class="space-y-3">
			<Typography.H3 id="nested">{m.drawer_nested()}</Typography.H3>
			<Typography.P>{m.drawer_nested_detail()}</Typography.P>
			<DocsExample source={nestedSource} filename="example-nested.svelte">
				<ExampleNested />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.drawer_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				rows={[
					{ name: "open", type: "boolean", fallback: "false", description: m.alert_dialog_prop_open() },
					{ name: "onOpenChange", type: "(open: boolean) => void", fallback: "undefined", description: m.alert_dialog_prop_change() },
					{ name: "direction", type: '"bottom" | "top" | "left" | "right"', fallback: '"bottom"', description: m.drawer_prop_direction() },
					{ name: "dismissible", type: "boolean", fallback: "true", description: m.drawer_prop_dismissible() },
					{ name: "closeOnOutsideClick", type: "boolean", fallback: "true", description: m.drawer_prop_outside() },
					{ name: "closeThreshold", type: "number", fallback: "0.25", description: m.drawer_prop_threshold() },
					{ name: "snapPoints", type: "(number | string)[]", fallback: "undefined", description: m.drawer_prop_points() },
					{ name: "activeSnapPoint", type: "number | string | null", fallback: "null", description: m.drawer_prop_active() },
					{ name: "onActiveSnapPointChange", type: "(point: number | string | null) => void", fallback: "undefined", description: m.drawer_prop_point_change() },
					{ name: "fadeFromIndex", type: "number", fallback: "—", description: m.drawer_prop_fade() },
					{ name: "scrollLockTimeout", type: "number", fallback: "100", description: m.drawer_prop_lock() },
					{ name: "shouldScaleBackground", type: "boolean", fallback: "true", description: m.drawer_prop_scale() },
					{ name: "portal", type: "HTMLElement | string | null", fallback: "document.body", description: m.drawer_prop_portal() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="nested-root">NestedRoot</Typography.H3>
			<Typography.P>{m.drawer_nested_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="nested-root"
				rows={[
					{ name: "open", type: "boolean", fallback: "false", description: m.alert_dialog_prop_open() },
					{ name: "onOpenChange", type: "(open: boolean) => void", fallback: "undefined", description: m.alert_dialog_prop_change() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="trigger-close">Trigger / Close</Typography.H3>
			<DocsPropsTable
				labelledBy="trigger-close"
				native={buttonAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLButtonElement", fallback: "undefined", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="content">Content</Typography.H3>
			<Typography.P>{m.drawer_content_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="content"
				native={divAttributes}
				rows={[
					{ name: "portalProps", type: 'Omit<PortalProps, "children">', fallback: "undefined", description: m.drawer_prop_portal_props() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement", fallback: "undefined", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="title">Title</Typography.H3>
			<DocsPropsTable
				labelledBy="title"
				native={headingAttributes}
				rows={[
					{ name: "level", type: '"h1" | "h2" | "h3" | "h4" | "h5" | "h6"', fallback: '"h2"', description: m.docs_heading_level() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLHeadingElement", fallback: "undefined", description: m.drawer_prop_heading_ref() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="header-footer">Header / Footer</Typography.H3>
			<Typography.P>{m.drawer_header_footer()}</Typography.P>
			<DocsPropsTable
				labelledBy="header-footer"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="description">Description</Typography.H3>
			<DocsPropsTable
				labelledBy="description"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement", fallback: "undefined", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="portal-overlay">Portal / Overlay</Typography.H3>
			<Typography.P>{m.drawer_portal_overlay()}</Typography.P>
			<DocsCodeBlock source={backdropSource} language="svelte" />
			<DocsPropsTable
				labelledBy="portal-overlay"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.drawer_prop_portal_children() },
					{ name: "ref", type: "HTMLDivElement", fallback: "undefined", description: m.drawer_prop_overlay_ref() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
