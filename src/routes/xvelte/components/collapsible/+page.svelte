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
	import ExampleDisabled from "./example-disabled.svelte";
	import disabledSource from "./example-disabled.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Collapsible from "@xurxomf/xvelte/components/collapsible";',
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

<DocsArticle title="Collapsible" description={m.collapsible_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.collapsible_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="controlled">{m.collapsible_controlled()}</Typography.H3>
			<Typography.P>{m.collapsible_controlled_detail()}</Typography.P>
			<DocsExample source={controlledSource} filename="example-controlled.svelte">
				<ExampleControlled />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="disabled">{m.collapsible_disabled()}</Typography.H3>
			<Typography.P>{m.collapsible_disabled_detail()}</Typography.P>
			<DocsExample source={disabledSource} filename="example-disabled.svelte">
				<ExampleDisabled />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.collapsible_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "open", type: "boolean", fallback: "false", description: m.collapsible_prop_open() },
					{ name: "disabled", type: "boolean", fallback: "false", description: m.collapsible_prop_disabled() },
					{ name: "onOpenChange", type: "(open: boolean) => void", fallback: "undefined", description: m.collapsible_prop_change() },
					{ name: "onOpenChangeComplete", type: "(open: boolean) => void", fallback: "undefined", description: m.collapsible_prop_complete() },
					{ name: "child", type: 'RootProps["child"]', fallback: "undefined", description: m.docs_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="trigger">Trigger</Typography.H3>
			<DocsPropsTable
				labelledBy="trigger"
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
			<DocsPropsTable
				labelledBy="content"
				native={divAttributes}
				rows={[
					{ name: "forceMount", type: "boolean", fallback: "false", description: m.collapsible_prop_mount() },
					{ name: "hiddenUntilFound", type: "boolean", fallback: "false", description: m.collapsible_prop_found() },
					{ name: "child", type: 'ContentProps["child"]', fallback: "undefined", description: m.collapsible_prop_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
