<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleNumber from "./example-number.svelte";
	import numberSource from "./example-number.svelte?raw";
	import ExampleFile from "./example-file.svelte";
	import fileSource from "./example-file.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Input from "@xurxomf/xvelte/components/input";',
		'<\/script>'
	].join("\n");

	const inputAttributes = {
		element: "<input>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input#attributes"
	};
</script>

<DocsArticle title="Input" description={m.input_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.input_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="number">{m.input_number()}</Typography.H3>
			<Typography.P>{m.input_number_detail()}</Typography.P>
			<DocsExample source={numberSource} filename="example-number.svelte">
				<ExampleNumber />
			</DocsExample>
		</section>
		<section class="space-y-3">
			<Typography.H3 id="file">{m.input_file()}</Typography.H3>
			<Typography.P>{m.input_file_detail()}</Typography.P>
			<DocsExample source={fileSource} filename="example-file.svelte">
				<ExampleFile />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.input_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.input_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={inputAttributes}
				rows={[
					{ name: "value", type: 'HTMLInputAttributes["value"]', fallback: "undefined", description: m.input_prop_value() },
					{ name: "files", type: "FileList", fallback: "undefined", description: m.input_prop_files() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_input() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="root-types">RootTypes</Typography.H3>
			<Typography.P>{m.input_root_types()}</Typography.P>
		</section>
	</section>
</DocsArticle>
