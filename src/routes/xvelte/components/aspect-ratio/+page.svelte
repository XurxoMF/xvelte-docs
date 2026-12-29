<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleSquare from "./example-square.svelte";
	import squareSource from "./example-square.svelte?raw";
	import ExampleDelegated from "./example-delegated.svelte";
	import delegatedSource from "./example-delegated.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as AspectRatio from "@xurxomf/xvelte/components/aspect-ratio";',
		'<\/script>'
	].join("\n");

	const divAttributes = {
		element: "<div>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/div#attributes"
	};
</script>

<DocsArticle title="Aspect Ratio" description={m.aspect_ratio_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.aspect_ratio_setup()}</Typography.P>
		<Typography.P>
			{m.docs_sample_pattern()}
			<Typography.Link href="/samples/pattern.webp" download="pattern.webp">pattern.webp</Typography.Link>
		</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="square">{m.aspect_ratio_square()}</Typography.H3>
			<Typography.P>{m.aspect_ratio_square_detail()}</Typography.P>
			<DocsExample source={squareSource} filename="example-square.svelte">
				<ExampleSquare />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="delegated">{m.aspect_ratio_delegate()}</Typography.H3>
			<Typography.P>{m.aspect_ratio_delegate_detail()}</Typography.P>
			<DocsExample source={delegatedSource} filename="example-delegated.svelte">
				<ExampleDelegated />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>
		<Typography.P>{m.aspect_ratio_api()}</Typography.P>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<DocsPropsTable
				labelledBy="root"
				native={divAttributes}
				rows={[
					{ name: "ratio", type: "number", fallback: "1", description: m.aspect_ratio_prop_ratio() },
					{ name: "child", type: 'RootProps["child"]', fallback: "undefined", description: m.aspect_ratio_prop_child() },
					{ name: "children", type: "Snippet", fallback: "undefined", description: m.docs_children() },
					{ name: "ref", type: "HTMLDivElement | null", fallback: "null", description: m.aspect_ratio_prop_ref() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
