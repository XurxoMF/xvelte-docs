<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleCombination from "./example-combination.svelte";
	import combinationSource from "./example-combination.svelte?raw";
	import ExampleButton from "./example-button.svelte";
	import buttonSource from "./example-button.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Kbd from "@xurxomf/xvelte/components/kbd";',
		'<\/script>'
	].join("\n");

	const kbdAttributes = {
		element: "<kbd>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/kbd#attributes"
	};
</script>

<DocsArticle title="Kbd" description={m.kbd_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.kbd_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="combination">{m.kbd_combination()}</Typography.H3>
			<Typography.P>{m.kbd_combination_detail()}</Typography.P>
			<DocsExample source={combinationSource} filename="example-combination.svelte">
				<ExampleCombination />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="button">{m.kbd_button()}</Typography.H3>
			<Typography.P>{m.kbd_button_detail()}</Typography.P>
			<DocsExample source={buttonSource} filename="example-button.svelte">
				<ExampleButton />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.kbd_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="parts">Key / Group</Typography.H3>
			<Typography.P>{m.kbd_parts_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="parts"
				native={kbdAttributes}
				rows={[
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.kbd_prop_ref() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
