<script lang="ts">
	import * as Typography from "@xurxomf/xvelte/components/typography";
	import DocsArticle from "#lib/components/docs-article.svelte";
	import DocsCodeBlock from "#lib/components/docs-code-block.svelte";
	import DocsExample from "#lib/components/docs-example.svelte";
	import DocsPropsTable from "#lib/components/docs-props-table.svelte";
	import { m } from "#lib/paraglide/messages.js";
	import ExampleBasic from "./example-basic.svelte";
	import basicSource from "./example-basic.svelte?raw";
	import ExampleForm from "./example-form.svelte";
	import formSource from "./example-form.svelte?raw";
	import ExampleSizes from "./example-sizes.svelte";
	import sizesSource from "./example-sizes.svelte?raw";
	import ExampleVariants from "./example-variants.svelte";
	import variantsSource from "./example-variants.svelte?raw";

	const importSource = [
		'<script lang="ts">',
		'\timport * as Button from "@xurxomf/xvelte/components/button";',
		'<\/script>'
	].join("\n");

	const rootVariantsSource = [
		'<script lang="ts">',
		'\timport * as Button from "@xurxomf/xvelte/components/button";',
		"",
		'\tconst classes = Button.rootVariants({ variant: "outline", size: "sm" });',
		'<\/script>'
	].join("\n");

	const native = {
		element: "<button>",
		href: "https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/button#attributes"
	};

	const props = $derived([
		{ name: "variant", type: "RootVariants", fallback: '"default"', description: m.button_prop_variant() },
		{ name: "size", type: "RootSizes", fallback: '"default"', description: m.button_prop_size() },
		{ name: "children", type: "Snippet", fallback: "undefined", description: m.button_prop_children() },
		{ name: "ref", type: "HTMLElement | null", fallback: "null", description: m.button_prop_ref() }
	]);
</script>

<DocsArticle title="Button" description={m.button_description()} showToc>
	<DocsExample source={basicSource} filename="example-basic.svelte">
		<ExampleBasic />
	</DocsExample>

	<section class="space-y-3">
		<Typography.H2 id="import">{m.docs_import()}</Typography.H2>
		<DocsCodeBlock source={importSource} language="svelte" />
	</section>

	<section class="space-y-6">
		<Typography.H2 id="examples">{m.docs_examples()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="variants">{m.button_variants()}</Typography.H3>
			<Typography.P>{m.button_variants_description()}</Typography.P>
			<DocsExample source={variantsSource} filename="example-variants.svelte">
				<ExampleVariants />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="sizes">{m.button_sizes()}</Typography.H3>
			<Typography.P>{m.button_sizes_description()}</Typography.P>
			<DocsExample source={sizesSource} filename="example-sizes.svelte">
				<ExampleSizes />
			</DocsExample>
		</section>

		<section class="space-y-3">
			<Typography.H3 id="form">{m.button_form()}</Typography.H3>
			<Typography.P>{m.button_form_description()}</Typography.P>
			<DocsExample source={formSource} filename="example-form.svelte">
				<ExampleForm />
			</DocsExample>
		</section>
	</section>

	<section class="space-y-6">
		<Typography.H2 id="api">{m.docs_api_reference()}</Typography.H2>

		<section class="space-y-3">
			<Typography.H3 id="root">Root</Typography.H3>
			<Typography.P>{m.button_root_description()}</Typography.P>
			<DocsPropsTable labelledBy="root" rows={props} {native} />
		</section>

		<section class="space-y-3">
			<Typography.H3 id="root-variants">rootVariants</Typography.H3>
			<Typography.P>{m.button_root_variants_description()}</Typography.P>
			<DocsCodeBlock source={rootVariantsSource} language="svelte" />
		</section>
	</section>
</DocsArticle>
