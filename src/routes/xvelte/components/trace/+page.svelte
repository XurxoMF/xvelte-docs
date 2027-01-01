<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleDetails from "./example-details.svelte";
	import detailsSource from "./example-details.svelte?raw";
	import ExampleLink from "./example-link.svelte";
	import linkSource from "./example-link.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Trace from "@xurxomf/xvelte/components/trace";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const spanAttributes = {
		element: "<span>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/span#attributes"
	};

	const buttonAttributes = {
		element: "<button>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#attributes"
	};
</script>

<DocsArticle title="Trace" description={m.trace_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.trace_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="details">{m.trace_details()}</Typography.H3>
			<Typography.P>{m.trace_details_detail()}</Typography.P>
			<DocsExample source={detailsSource} filename="example-details.svelte">
				<ExampleDetails />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="link">{m.trace_link()}</Typography.H3>
			<Typography.P>{m.trace_link_detail()}</Typography.P>
			<DocsExample source={linkSource} filename="example-link.svelte">
				<ExampleLink />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.trace_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="line">Line</Typography.H3>
			<Typography.P>{m.trace_line_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="line"
				native={spanAttributes}
				rows={[
					{ name: "status", type: "LineStatus", fallback: "undefined", description: m.trace_prop_status() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_span() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="line-parts">Icon / Title / Description</Typography.H3>
			<Typography.P>{m.trace_parts_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="line-parts"
				native={spanAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_span() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="collapsible">Collapsible</Typography.H3>
			<Typography.P>{m.trace_collapsible_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="collapsible"
				native={divAttributes}
				rows={[
					{ name: "open", type: "boolean", fallback: "false", description: m.docs_open_state() },
					{ name: "onOpenChange", type: "(open: boolean) => void", fallback: "undefined", description: m.docs_on_open_change() },
					{ name: "onOpenChangeComplete", type: "(open: boolean) => void", fallback: "undefined", description: m.docs_on_open_complete() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.trace_prop_disabled() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "child", type: "Snippet<[{ props }]>", fallback: "undefined", description: m.docs_child() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="trigger">CollapsibleTrigger</Typography.H3>
			<Typography.P>{m.trace_trigger_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="trigger"
				native={buttonAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_button() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="content">CollapsibleContent</Typography.H3>
			<Typography.P>{m.trace_content_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="content"
				native={divAttributes}
				rows={[
					{ name: "forceMount", type: "boolean", fallback: "false", description: m.trace_prop_force() },
					{ name: "hiddenUntilFound", type: "boolean", fallback: "false", description: m.trace_prop_find() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
