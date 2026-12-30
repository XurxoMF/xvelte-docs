<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExamplePaste from "./example-paste.svelte";
	import pasteSource from "./example-paste.svelte?raw";
	import ExampleHelpers from "./example-helpers.svelte";
	import helpersSource from "./example-helpers.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as InputIPv4 from "@xurxomf/xvelte/components/input-ipv4";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};

	const helpersApiSource = [
		'declare function safeParseIPv4(value: string | undefined): IPv4Segments | undefined;',
		'declare function isValidIPv4(value: string | null | undefined): boolean;'
	].join("\n");
</script>

<DocsArticle title="Input IPv4" description={m.input_ipv4_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.input_ipv4_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="paste">{m.input_ipv4_paste()}</Typography.H3>
			<Typography.P>{m.input_ipv4_paste_detail()}</Typography.P>
			<DocsExample source={pasteSource} filename="example-paste.svelte">
				<ExamplePaste />
			</DocsExample>
		</section>
		<section class="space-y-3">
			<Typography.H3 id="helpers">{m.input_ipv4_helpers()}</Typography.H3>
			<Typography.P>{m.input_ipv4_helpers_detail()}</Typography.P>
			<DocsExample source={helpersSource} filename="example-helpers.svelte">
				<ExampleHelpers />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.input_ipv4_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.input_ip_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "value", type: "string | null", fallback: "null", description: m.input_ip_prop_value() },
					{ name: "valid", type: "boolean", fallback: "false", description: m.input_ipv4_prop_valid() },
					{ name: "separator", type: '"." | " " | "_"', fallback: '"."', description: m.input_ip_prop_separator() },
					{ name: "placeholder", type: "string", fallback: "undefined", description: m.input_ip_prop_placeholder() },
					{ name: "name", type: "string", fallback: "undefined", description: m.input_ip_prop_name() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="helpers-api">safeParseIPv4 / isValidIPv4</Typography.H3>
			<Typography.P>{m.input_ipv4_helpers_api()}</Typography.P>
			<DocsCodeBlock source={helpersApiSource} language="typescript" />
		</section>
	</section>
</DocsArticle>
