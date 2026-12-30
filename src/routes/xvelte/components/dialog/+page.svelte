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
	import ExampleBackdrop from "./example-backdrop.svelte";
	import backdropSource from "./example-backdrop.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Dialog from "@xurxomf/xvelte/components/dialog";',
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

<DocsArticle title="Dialog" description={m.dialog_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.dialog_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="controlled">{m.dialog_controlled()}</Typography.H3>
			<Typography.P>{m.dialog_controlled_detail()}</Typography.P>
			<DocsExample source={controlledSource} filename="example-controlled.svelte">
				<ExampleControlled />
			</DocsExample>
		</section>
		<section class="space-y-3">
			<Typography.H3 id="backdrop">{m.dialog_backdrop()}</Typography.H3>
			<Typography.P>{m.dialog_backdrop_detail()}</Typography.P>
			<DocsExample source={backdropSource} filename="example-backdrop.svelte">
				<ExampleBackdrop />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.dialog_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				rows={[
					{ name: "open", type: "boolean", fallback: "false", description: m.alert_dialog_prop_open() },
					{ name: "onOpenChange", type: "(open: boolean) => void", fallback: "undefined", description: m.alert_dialog_prop_change() },
					{ name: "onOpenChangeComplete", type: "(open: boolean) => void", fallback: "undefined", description: m.alert_dialog_prop_complete() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="trigger-close">Trigger / Close</Typography.H3>
			<Typography.P>{m.dialog_trigger_close()}</Typography.P>
			<DocsPropsTable
				labelledBy="trigger-close"
				native={buttonAttributes}
				rows={[
					{ name: "child", type: 'TriggerProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLButtonElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="content">Content</Typography.H3>
			<Typography.P>{m.dialog_content_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="content"
				native={divAttributes}
				rows={[
					{ name: "portalProps", type: 'Omit<PortalProps, "children">', fallback: "undefined", description: m.alert_dialog_prop_portal() },
					{ name: "showOverlay", type: "boolean", fallback: "true", description: m.dialog_prop_overlay() },
					{ name: "showCloseButton", type: "boolean", fallback: "true", description: m.dialog_prop_content_close() },
					{ name: "forceMount", type: "boolean", fallback: "false", description: m.alert_dialog_prop_force_mount() },
					{ name: "trapFocus", type: "boolean", fallback: "true", description: m.alert_dialog_prop_focus() },
					{ name: "preventScroll", type: "boolean", fallback: "true", description: m.dialog_prop_scroll() },
					{ name: "interactOutsideBehavior", type: 'ContentProps["interactOutsideBehavior"]', fallback: '"close"', description: m.dialog_prop_outside() },
					{ name: "escapeKeydownBehavior", type: 'ContentProps["escapeKeydownBehavior"]', fallback: '"close"', description: m.dialog_prop_escape() },
					{ name: "children", type: "Snippet", fallback: "—", description: m.docs_required_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="title">Title</Typography.H3>
			<DocsPropsTable
				labelledBy="title"
				native={divAttributes}
				rows={[
					{ name: "level", type: "1 | 2 | 3 | 4 | 5 | 6", fallback: "2", description: m.docs_heading_level() },
					{ name: "child", type: 'TitleProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="header-description">Header / Description</Typography.H3>
			<Typography.P>{m.dialog_header_description()}</Typography.P>
			<DocsPropsTable
				labelledBy="header-description"
				native={divAttributes}
				rows={[
					{ name: "child", type: 'DescriptionProps["child"]', fallback: "undefined", description: m.dialog_prop_description_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="footer">Footer</Typography.H3>
			<DocsPropsTable
				labelledBy="footer"
				native={divAttributes}
				rows={[
					{ name: "showCloseButton", type: "boolean", fallback: "false", description: m.dialog_prop_footer_close() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="portal">Portal</Typography.H3>
			<DocsPropsTable
				labelledBy="portal"
				rows={[
					{ name: "to", type: "Element | string", fallback: "document.body", description: m.alert_dialog_prop_target() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.alert_dialog_prop_disabled() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="overlay">Overlay</Typography.H3>
			<DocsPropsTable
				labelledBy="overlay"
				native={divAttributes}
				rows={[
					{ name: "forceMount", type: "boolean", fallback: "false", description: m.alert_dialog_prop_force_mount() },
					{ name: "child", type: 'OverlayProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "children", type: 'OverlayProps["children"]', fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
