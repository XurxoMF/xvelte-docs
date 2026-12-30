<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleWrapped from "./example-wrapped.svelte";
	import wrappedSource from "./example-wrapped.svelte?raw";
	import ExampleDisabled from "./example-disabled.svelte";
	import disabledSource from "./example-disabled.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Label from "@xurxomf/xvelte/components/label";',
		'<\/script>'
	].join("\n");

	const labelAttributes = {
		element: "<label>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/label#attributes"
	};
</script>

<DocsArticle title="Label" description={m.label_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.label_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="wrapped">{m.label_wrapped()}</Typography.H3>
			<Typography.P>{m.label_wrapped_detail()}</Typography.P>
			<DocsExample source={wrappedSource} filename="example-wrapped.svelte">
				<ExampleWrapped />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="disabled">{m.label_disabled()}</Typography.H3>
			<Typography.P>{m.label_disabled_detail()}</Typography.P>
			<DocsExample source={disabledSource} filename="example-disabled.svelte">
				<ExampleDisabled />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.label_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.label_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={labelAttributes}
				rows={[
					{ name: "child", type: 'RootProps["child"]', fallback: "undefined", description: m.label_prop_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.label_prop_ref() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
