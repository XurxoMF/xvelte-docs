<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleCount from "./example-count.svelte";
	import countSource from "./example-count.svelte?raw";
	import ExampleUnknown from "./example-unknown.svelte";
	import unknownSource from "./example-unknown.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Progress from "@xurxomf/xvelte/components/progress";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};
</script>

<DocsArticle title="Progress" description={m.progress_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.progress_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="count">{m.progress_count()}</Typography.H3>
			<Typography.P>{m.progress_count_detail()}</Typography.P>
			<DocsExample source={countSource} filename="example-count.svelte">
				<ExampleCount />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="unknown">{m.progress_unknown()}</Typography.H3>
			<Typography.P>{m.progress_unknown_detail()}</Typography.P>
			<DocsExample source={unknownSource} filename="example-unknown.svelte">
				<ExampleUnknown />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.progress_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.progress_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "value", type: "number | null", fallback: "0", description: m.progress_prop_value() },
					{ name: "max", type: "number", fallback: "100", description: m.progress_prop_max() },
					{ name: "min", type: "number", fallback: "0", description: m.progress_prop_min() },
					{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.docs_ref_div() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
