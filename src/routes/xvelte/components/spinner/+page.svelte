<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleButton from "./example-button.svelte";
	import buttonSource from "./example-button.svelte?raw";
	import ExampleSize from "./example-size.svelte";
	import sizeSource from "./example-size.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Spinner from "@xurxomf/xvelte/components/spinner";',
		'<\/script>'
	].join("\n");

	const svgAttributes = {
		element: "<svg>",
		href: "https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Element/svg#attributes"
	};
</script>

<DocsArticle title="Spinner" description={m.spinner_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
		<Typography.P>{m.spinner_setup()}</Typography.P>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="button">{m.spinner_button()}</Typography.H3>
			<Typography.P>{m.spinner_button_detail()}</Typography.P>
			<DocsExample source={buttonSource} filename="example-button.svelte">
				<ExampleButton />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="size">{m.spinner_size()}</Typography.H3>
			<Typography.P>{m.spinner_size_detail()}</Typography.P>
			<DocsExample source={sizeSource} filename="example-size.svelte">
				<ExampleSize />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.spinner_root_note()}</Typography.P>
			<DocsPropsTable
				labelledBy="root"
				native={svgAttributes}
				rows={[
					{ name: "role", type: 'SVGAttributes<SVGSVGElement>["role"]', fallback: '"status"', description: m.spinner_prop_role() },
					{ name: "aria-label", type: "string", fallback: "—", description: m.spinner_prop_label() },
				]}
			/>
		</section>
	</section>
</DocsArticle>
