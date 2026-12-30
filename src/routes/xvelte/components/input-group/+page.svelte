<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleAction from "./example-action.svelte";
	import actionSource from "./example-action.svelte?raw";
	import ExampleTextarea from "./example-textarea.svelte";
	import textareaSource from "./example-textarea.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as InputGroup from "@xurxomf/xvelte/components/input-group";',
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
</script>

<DocsArticle title="Input Group" description={m.input_group_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.input_group_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="action">{m.input_group_action()}</Typography.H3>
			<Typography.P>{m.input_group_action_detail()}</Typography.P>
			<DocsExample source={actionSource} filename="example-action.svelte">
				<ExampleAction />
			</DocsExample>
		</section>
		<section class="space-y-3">
			<Typography.H3 id="textarea">{m.input_group_textarea()}</Typography.H3>
			<Typography.P>{m.input_group_textarea_detail()}</Typography.P>
			<DocsExample source={textareaSource} filename="example-textarea.svelte">
				<ExampleTextarea />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.input_group_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.input_group_root_note()}</Typography.P>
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
			<Typography.H3 id="addon">Addon</Typography.H3>
			<Typography.P>{m.input_group_addon_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="addon"
				native={divAttributes}
				rows={[
					{ name: "align", type: '"inline-start" | "inline-end" | "block-start" | "block-end"', fallback: '"inline-start"', description: m.input_group_prop_align() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="text">Text</Typography.H3>
			<Typography.P>{m.input_group_text_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="text"
				native={spanAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_span() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
